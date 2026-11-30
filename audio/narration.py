"""Generate and review a local narration take using Ink Explainer."""

import argparse
import json
import os
from dataclasses import replace
from pathlib import Path
from tempfile import TemporaryDirectory

from narration_script import prepare_script, read_object, read_pronunciations


LOCAL = Path(__file__).resolve().parents[1] / ".narration"
REFERENCE = LOCAL / "ink-explainer.wav"
MODEL = "KittenML/kitten-tts-2"


def save_take(output, report_path, audio, sample_rate, report):
    import soundfile as sf

    output.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(prefix=".narration-", dir=output.parent) as temp:
        staged = Path(temp) / "take.wav"
        staged_report = Path(temp) / "review.json"
        sf.write(staged, audio, sample_rate, subtype="PCM_16")
        staged_report.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        # Publish finished files without replacing a take from another process.
        os.link(staged_report, report_path)
        try:
            os.link(staged, output)
        except BaseException:
            if staged_report.samefile(report_path):
                report_path.unlink()
            raise


def assemble_audio(chunks, segments, sample_rate, default_gap_ms):
    import numpy as np

    parts = []
    for index, (chunk, segment) in enumerate(zip(chunks, segments, strict=True)):
        parts.append(chunk)
        gap = segment.pause_after_ms
        if gap is None and index + 1 < len(chunks):
            gap = default_gap_ms
        if gap:
            parts.append(np.zeros(round(sample_rate * gap / 1000), dtype=np.float32))
    return np.concatenate(parts)


def generate_narration(script, output, seed, *, pronunciations_path=None, delivery_path=None,
                       preview_line=None, language=None, measure_only=False, automatic_cues=True):
    if output.suffix.lower() != ".wav":
        raise ValueError("The output path must end in .wav.")
    report_path = output.with_suffix(".review.json")
    for path in (output, report_path):
        if path.exists():
            raise FileExistsError(f"Choose a new output path. {path} already exists.")
    text = script.read_text(encoding="utf-8-sig")
    if not text.strip():
        raise ValueError(f"Text file is empty at {script}.")

    default_pronunciations = LOCAL / "pronunciation.json"
    default_delivery = script.with_suffix(".delivery.json")
    if pronunciations_path is None and default_pronunciations.is_file():
        pronunciations_path = default_pronunciations
    if delivery_path is None and default_delivery.is_file():
        delivery_path = default_delivery
    pronunciations = read_pronunciations(pronunciations_path) if pronunciations_path else {}
    notes = read_object(delivery_path) if delivery_path else {}
    segments, used_pronunciations = prepare_script(
        text, pronunciations, notes, preview_line, automatic=automatic_cues,
    )
    initial_cues = [segment.automatic_emphasis for segment in segments if segment.automatic_emphasis]
    automatic_pronunciations = {
        term: spoken for term, spoken in used_pronunciations.items()
        if term.casefold() not in pronunciations
    }

    if not REFERENCE.is_file() or not REFERENCE.with_suffix(".txt").is_file():
        raise FileNotFoundError(f"Set up the Ink Explainer WAV and transcript in {LOCAL}.")
    reference_text = REFERENCE.with_suffix(".txt").read_text(encoding="utf-8-sig").strip()
    if not reference_text:
        raise ValueError("The Ink Explainer reference transcript is empty.")

    import librosa
    import numpy as np
    import soundfile as sf
    from faster_whisper import WhisperModel
    from kittenml import KittenTTS
    from kittenml.kittentts2.text import normalize_text

    from narration_review import (
        WHISPER_MODEL, change_tempo, matching_tempo, measure_delivery, shorten_sentence_pauses,
        transcribe, transcript_check,
    )

    reference, reference_rate = sf.read(REFERENCE, dtype="float32")
    if reference.ndim != 1 or reference_rate != 24000 or not 5 <= reference.size / reference_rate <= 30:
        raise ValueError("The Ink Explainer reference must be a 5–30 second mono 24 kHz WAV.")

    print("Measuring the Ink Explainer reference.", flush=True)
    recognizer = WhisperModel(WHISPER_MODEL, device="cpu", compute_type="int8", cpu_threads=4)
    reference_speech = transcribe(recognizer, reference, reference_rate, language="en")
    baseline = measure_delivery(reference, reference_rate, reference_speech)
    natural_gap_ms = baseline["median_sentence_pause_ms"] or baseline["median_pause_ms"]
    gap_ms = min(400, max(120, natural_gap_ms)) if natural_gap_ms is not None else 160

    print("Generating with KittenTTS 2 and the Ink Explainer reference.", flush=True)
    model = KittenTTS(MODEL, device="cpu", weights="packed", decoder="default")
    sample_rate = model.sample_rate
    expected = "\n".join(segment.spoken for segment in segments)
    notes_for_review = []
    attempts = []
    model_gap_ms = gap_ms if not measure_only else 160

    def synthesize(candidate_segments, candidate_seed, reason):
        chunks = []
        for segment in candidate_segments:
            if len(candidate_segments) > 1:
                print(f"Generating script lines {segment.first_line}–{segment.last_line}.", flush=True)
            chunk = model.generate(
                segment.prompt, reference=str(REFERENCE), reference_text=reference_text,
                use_reference_prompt=True, preset="stable", normalize=True,
                advanced={
                    "seed": candidate_seed, "chunk_gap_s": model_gap_ms / 1000, "repetition_penalty": 1.1,
                    "use_emotion": segment.use_emotion,
                },
            )
            if chunk.ndim != 1 or not chunk.size or not np.isfinite(chunk).all():
                raise ValueError("KittenTTS did not return valid mono audio.")
            if np.max(np.abs(chunk)) < 0.001:
                raise ValueError(f"KittenTTS returned silent audio near script line {segment.first_line}.")
            if len(candidate_segments) > 1 or segment.pause_after_ms is not None:
                chunk, _ = librosa.effects.trim(chunk, top_db=45, frame_length=512, hop_length=128)
                fade = min(round(sample_rate * 0.005), chunk.size // 2)
                if fade:
                    chunk = chunk.copy()
                    ramp = np.linspace(0, 1, fade, dtype=np.float32)
                    chunk[:fade] *= ramp
                    chunk[-fade:] *= ramp[::-1]
            chunks.append(chunk)

        word_count = len(expected.split())
        if word_count >= 10 and sum(chunk.size for chunk in chunks) / sample_rate < word_count / 8:
            raise ValueError("KittenTTS returned a take too short for the script.")
        audio = assemble_audio(chunks, candidate_segments, sample_rate, gap_ms)
        speech = transcribe(recognizer, audio, sample_rate, language=language)
        check = transcript_check(expected, speech.text, used_pronunciations, normalize_text)
        attempts.append({
            "reason": reason, "seed": candidate_seed, "transcript_edit_count": check["edit_count"],
        })
        return chunks, audio, speech, check

    try:
        take = synthesize(segments, seed, "default")
    except ValueError as error:
        attempts.append({"reason": "default", "seed": seed, "error": str(error)})
        if not automatic_cues:
            raise
        take = None

    selected_seed = seed
    selected_attempt = 0
    if automatic_cues and (take is None or take[3]["edit_count"]):
        print("Trying one alternate take after the wording check.", flush=True)
        if initial_cues:
            alternate = [
                replace(segment, prompt=segment.spoken, use_emotion=False, automatic_emphasis=None)
                if segment.automatic_emphasis else segment
                for segment in segments
            ]
            alternate_seed = seed
            reason = "plain phrasing"
        else:
            alternate = segments
            alternate_seed = seed ^ 1
            reason = "alternate seed"
        try:
            candidate = synthesize(alternate, alternate_seed, reason)
        except ValueError as error:
            attempts.append({"reason": reason, "seed": alternate_seed, "error": str(error)})
            if take is None:
                raise
        else:
            if take is None or candidate[3]["edit_count"] < take[3]["edit_count"]:
                take = candidate
                segments = alternate
                selected_seed = alternate_seed
                selected_attempt = 1

    del model
    chunks, audio, speech, check = take
    print("Matching delivery to the reference.", flush=True)
    before = measure_delivery(audio, sample_rate, speech)
    after = before
    proposed_tempo = matching_tempo(baseline, before, check)
    applied_tempo = 1.0
    if not measure_only and proposed_tempo != 1.0:
        adjusted = assemble_audio(
            [change_tempo(chunk, sample_rate, proposed_tempo) for chunk in chunks],
            segments, sample_rate, gap_ms,
        )
        adjusted_speech = transcribe(recognizer, adjusted, sample_rate, language=speech.language)
        adjusted_check = transcript_check(expected, adjusted_speech.text, used_pronunciations, normalize_text)
        if adjusted_check["edit_count"] <= check["edit_count"]:
            audio, speech, check = adjusted, adjusted_speech, adjusted_check
            after = measure_delivery(audio, sample_rate, speech)
            applied_tempo = proposed_tempo
        else:
            notes_for_review.append("Tempo adjustment was reverted because it increased transcript differences.")
    sentence_pause_trims = []
    target_pause = baseline["median_sentence_pause_ms"]
    measured_pause = after["median_sentence_pause_ms"]
    error_rate = check["word_error_rate"]
    if (
        not measure_only and len(segments) == 1 and segments[0].pause_after_ms is None
        and target_pause is not None and measured_pause is not None and measured_pause - target_pause >= 60
        and speech.language == baseline["language"] and error_rate is not None and error_rate <= 0.1
    ):
        adjusted, trims = shorten_sentence_pauses(audio, sample_rate, speech, target_pause)
        if trims:
            adjusted_speech = transcribe(recognizer, adjusted, sample_rate, language=speech.language)
            adjusted_check = transcript_check(expected, adjusted_speech.text, used_pronunciations, normalize_text)
            if adjusted_check["edit_count"] <= check["edit_count"]:
                adjusted_delivery = measure_delivery(adjusted, sample_rate, adjusted_speech)
                new_pause = adjusted_delivery["median_sentence_pause_ms"]
                if new_pause is not None and abs(new_pause - target_pause) < abs(measured_pause - target_pause):
                    audio, speech, check, after = adjusted, adjusted_speech, adjusted_check, adjusted_delivery
                    sentence_pause_trims = trims
            if not sentence_pause_trims:
                notes_for_review.append("Kept the earlier sentence pauses after checking wording and timing.")
    if check["edit_count"] or not check["expected_words"]:
        notes_for_review.append("Listen for each transcript difference and check the full last line.")
    if used_pronunciations:
        notes_for_review.append("Listen to the dictionary terms to confirm their pronunciation.")
    if any(segment.use_emotion for segment in segments):
        notes_for_review.append("Listen to the directed lines to confirm the intended emphasis or emotion.")

    peak = float(np.max(np.abs(audio)))
    peak_ceiling = 10 ** (-3 / 20)
    if peak > peak_ceiling:
        audio = audio * (peak_ceiling / peak)

    report = {
        "script": str(script),
        "seed": selected_seed,
        "requested_seed": seed,
        "generation_attempts": attempts,
        "selected_attempt": selected_attempt + 1,
        "language_override": language,
        "voice": "Ink Explainer",
        "preview_line": preview_line,
        "automatic_cues_enabled": automatic_cues,
        "pronunciations_applied": used_pronunciations,
        "automatic_pronunciations": automatic_pronunciations,
        "automatic_expression": [
            {"line": line, "emphasis": phrase, "cue": cue}
            for line, phrase, cue in initial_cues
        ],
        "automatic_expression_applied": any(segment.automatic_emphasis for segment in segments),
        "script_segments": [
            {"first_line": segment.first_line, "last_line": segment.last_line, "prompt": segment.prompt,
             "pause_after_ms": segment.pause_after_ms}
            for segment in segments
        ],
        "reference": baseline,
        "take_before_matching": before,
        "take": after,
        "suggested_tempo": proposed_tempo,
        "applied_tempo": applied_tempo,
        "default_join_pause_ms": gap_ms,
        "model_chunk_gap_ms": model_gap_ms,
        "sentence_pause_trims": sentence_pause_trims,
        "matching_enabled": not measure_only,
        "heard": speech.text,
        "transcript_check": check,
        "listening_review": notes_for_review,
    }
    save_take(output, report_path, audio, sample_rate, report)
    print(f"Saved {output} ({audio.size / sample_rate:.2f}s, {sample_rate} Hz mono).")
    if not check["edit_count"] and check["expected_words"]:
        print("Automatic transcript matches the script.")
    else:
        print("Automatic transcript needs review.")
    print(f"Saved delivery and transcript review to {report_path}.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("script", type=Path, help="Approved narration as a UTF-8 text file")
    parser.add_argument("output", type=Path, help="Path for a new WAV take")
    parser.add_argument("--seed", type=int, default=42, help="Sampling seed (defaults to 42)")
    parser.add_argument("--pronunciations", type=Path, help="Use this pronunciation dictionary")
    parser.add_argument("--delivery", type=Path, help="Use this per-line delivery notes file")
    parser.add_argument("--line", type=int, help="Preview a single 1-based script line")
    parser.add_argument("--language", help="Whisper language code, such as en, for the generated take")
    parser.add_argument("--measure-only", action="store_true", help="Measure delivery without editing tempo or sentence pauses")
    parser.add_argument("--no-automatic-cues", action="store_true",
                        help="Use only saved pronunciation and expression cues and skip the alternate take")
    args = parser.parse_args()
    try:
        generate_narration(
            args.script, args.output, args.seed, pronunciations_path=args.pronunciations,
            delivery_path=args.delivery, preview_line=args.line, language=args.language,
            measure_only=args.measure_only, automatic_cues=not args.no_automatic_cues,
        )
    except (OSError, ValueError, ImportError, RuntimeError) as error:
        parser.exit(1, f"Could not generate narration. {error}\n")


if __name__ == "__main__":
    main()
