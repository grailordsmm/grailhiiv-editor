"""Measure and review local narration against the voice reference."""

import re
import subprocess
from dataclasses import dataclass
from difflib import SequenceMatcher
from statistics import median

import numpy as np


WHISPER_MODEL = "small"
MIN_PAUSE_SECONDS = 0.20
MAX_TEMPO_CHANGE = 0.06
MAX_SENTENCE_PAUSE_TRIM_MS = 180
WORD = re.compile(r"[\u3040-\u30ff\u3400-\u9fff]|[^\W_\u3040-\u30ff\u3400-\u9fff]+(?:'[^\W_\u3040-\u30ff\u3400-\u9fff]+)*")


@dataclass(frozen=True)
class Speech:
    text: str
    language: str
    words: list


def transcribe(recognizer, audio, sample_rate, language=None):
    import librosa

    # Give Whisper PCM directly so the take and the reference share a decoding path.
    pcm = librosa.resample(audio, orig_sr=sample_rate, target_sr=16000)
    segments, info = recognizer.transcribe(
        pcm, language=language, beam_size=5, word_timestamps=True,
        condition_on_previous_text=False,
    )
    segments = list(segments)
    words = [word for segment in segments for word in segment.words or []
             if word.start is not None and word.end is not None]
    return Speech(" ".join(segment.text.strip() for segment in segments), info.language, words)


def tokens(text):
    return WORD.findall(text.casefold().replace("’", "'"))


def transcript_check(expected, heard, pronunciations, normalize):
    # A spelling and its saved spoken form are equivalent during transcription review.
    aliases = {}
    for spelling, spoken in pronunciations.items():
        aliases[tuple(tokens(normalize(spoken)))] = tokens(spelling)
    longest = max(map(len, aliases), default=0)

    def canonical(text):
        words = tokens(normalize(text))
        result = []
        index = 0
        while index < len(words):
            for size in range(min(longest, len(words) - index), 0, -1):
                alias = aliases.get(tuple(words[index:index + size]))
                if alias is not None:
                    result.extend(alias)
                    index += size
                    break
            else:
                result.append(words[index])
                index += 1
        return result

    script, take = canonical(expected), canonical(heard)
    differences = []
    errors = 0
    kinds = {"delete": "missing", "insert": "extra", "replace": "changed"}
    for kind, start, end, heard_start, heard_end in SequenceMatcher(
        None, script, take, autojunk=False,
    ).get_opcodes():
        if kind != "equal":
            errors += max(end - start, heard_end - heard_start)
            differences.append({
                "kind": kinds[kind], "expected": " ".join(script[start:end]),
                "heard": " ".join(take[heard_start:heard_end]),
            })
    return {"expected_words": len(script), "heard_words": len(take), "edit_count": errors,
            "word_error_rate": round(errors / len(script), 3) if script else None,
            "differences": differences}


def ends_sentence(word):
    return word.rstrip(" \"'”’»)]").endswith((".", "?", "!", "。", "？", "！"))


def measure_delivery(audio, sample_rate, speech):
    import librosa

    words = speech.words
    gaps = [(previous, current.start - previous.end)
            for previous, current in zip(words, words[1:])]
    pauses = [gap for _, gap in gaps if gap >= MIN_PAUSE_SECONDS]
    sentence_pauses = [max(0, gap) for previous, gap in gaps
                       if ends_sentence(previous.word)]
    spoken_seconds = words[-1].end - words[0].start - sum(pauses) if words else 0
    speech_tokens = len(tokens(speech.text))
    # Estimate pitch on voiced frames. The central 80% is less sensitive to octave errors.
    pitch, _, _ = librosa.pyin(
        audio, fmin=60, fmax=500, sr=sample_rate, frame_length=1024, hop_length=240,
    )
    voiced = pitch[np.isfinite(pitch)]
    pitch_metrics = {"median_hz": None, "range_semitones": None}
    if len(voiced) >= 10:
        low, high = np.percentile(voiced, [10, 90])
        pitch_metrics = {
            "median_hz": round(float(np.median(voiced)), 1),
            "range_semitones": round(float(12 * np.log2(high / low)), 1),
        }
    return {
        "language": speech.language,
        "duration_seconds": round(audio.size / sample_rate, 3),
        "tokens": speech_tokens,
        "speech_tokens_per_minute": round(speech_tokens * 60 / spoken_seconds, 1)
        if spoken_seconds >= 0.5 else None,
        "pause_count": len(pauses),
        "median_pause_ms": round(median(pauses) * 1000) if pauses else None,
        "median_sentence_pause_ms": round(median(sentence_pauses) * 1000) if sentence_pauses else None,
        "pitch": pitch_metrics,
    }


def matching_tempo(reference, take, transcript):
    target = reference["speech_tokens_per_minute"]
    current = take["speech_tokens_per_minute"]
    error_rate = transcript["word_error_rate"]
    if (
        take["language"] != reference["language"] or take["tokens"] < 8
        or not target or not current or error_rate is None or error_rate > 0.1
    ):
        return 1.0
    ratio = target / current
    if abs(ratio - 1) < 0.03:
        return 1.0
    return round(min(1 + MAX_TEMPO_CHANGE, max(1 - MAX_TEMPO_CHANGE, ratio)), 3)


def change_tempo(audio, sample_rate, tempo):
    pcm_format = ["-f", "f32le", "-ar", str(sample_rate), "-ac", "1"]
    result = subprocess.run(
        ["ffmpeg", "-hide_banner", "-loglevel", "error", *pcm_format, "-i", "pipe:0",
         "-af", f"atempo={tempo}", *pcm_format, "pipe:1"],
        input=audio.astype("<f4", copy=False).tobytes(), capture_output=True,
    )
    if result.returncode:
        raise RuntimeError(f"FFmpeg tempo adjustment failed. {result.stderr.decode(errors='replace').strip()}")
    return np.frombuffer(result.stdout, dtype="<f4")


def shorten_sentence_pauses(audio, sample_rate, speech, target_ms):
    # Only remove quiet samples well inside a confirmed pause. Retain a little
    # silence on both sides of the splice and blend them to avoid clicks.
    frame = max(1, round(sample_rate * 0.010))
    edge_margin = 3 * frame
    fade = max(1, round(sample_rate * 0.005))
    ramp = np.linspace(0, 1, fade, dtype=np.float32)
    threshold = float(np.max(np.abs(audio))) * 10 ** (-45 / 20)
    parts, trims = [], []
    cursor = 0
    for previous, current in zip(speech.words, speech.words[1:]):
        excess_ms = (current.start - previous.end) * 1000 - target_ms
        if excess_ms < 60 or not ends_sentence(previous.word):
            continue
        start = max(cursor, round(previous.end * sample_rate) + edge_margin)
        end = min(audio.size, round(current.start * sample_rate) - edge_margin)
        frames = (end - start) // frame
        if frames < 5:
            continue
        peak = np.max(np.abs(audio[start:start + frames * frame].reshape(frames, frame)), axis=1)
        edges = np.flatnonzero(np.diff(peak <= threshold, prepend=False, append=False))
        left, right = max(zip(edges[::2], edges[1::2]), key=lambda run: run[1] - run[0], default=(0, 0))
        quiet_samples = int(right - left) * frame
        cut = min(
            round(sample_rate * min(excess_ms, MAX_SENTENCE_PAUSE_TRIM_MS) / 1000),
            quiet_samples - 2 * frame - fade,
        )
        if cut < 3 * frame:
            continue
        cut_start = start + int(left) * frame + (quiet_samples - cut - fade) // 2
        cut_end = cut_start + cut
        parts.append(audio[cursor:cut_start])
        parts.append(audio[cut_start:cut_start + fade] * (1 - ramp) + audio[cut_end:cut_end + fade] * ramp)
        cursor = cut_end + fade
        trims.append({
            "after_word": previous.word.strip(),
            "start_ms": round(cut_start * 1000 / sample_rate),
            "removed_ms": round(cut * 1000 / sample_rate),
        })
    if not trims:
        return audio, trims
    parts.append(audio[cursor:])
    return np.concatenate(parts), trims
