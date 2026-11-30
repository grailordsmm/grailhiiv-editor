"""Prepare spoken text and optional delivery notes from an approved script."""

import json
import re
from dataclasses import dataclass

from narration_auto import INITIALISMS, infer_emphasis


EMOTIONS = frozenset({
    "angry", "contemplative", "excited", "joyful", "mundane",
    "nervous", "sad", "stern", "surprised", "tender",
})


@dataclass(frozen=True)
class Segment:
    first_line: int
    last_line: int
    spoken: str
    prompt: str
    use_emotion: bool = False
    pause_after_ms: int | None = None
    automatic_emphasis: tuple[int, str, str] | None = None


def read_object(path):
    def unique_keys(pairs):
        result = {}
        for key, value in pairs:
            if key in result:
                raise ValueError(f"Duplicate key {key!r} in {path}.")
            result[key] = value
        return result

    value = json.loads(path.read_text(encoding="utf-8-sig"), object_pairs_hook=unique_keys)
    if not isinstance(value, dict):
        raise ValueError(f"Expected a JSON object in {path}.")
    return value


def phrase_pattern(phrases, *, case_sensitive=()):
    # A whole phrase may include punctuation, as in C++ or A.I.
    alternatives = "|".join(
        re.escape(term) if term in case_sensitive else f"(?i:{re.escape(term)})"
        for term in sorted(phrases, key=len, reverse=True)
    )
    return re.compile(r"(?<!\w)(?:" + alternatives + r")(?!\w)")


def read_pronunciations(path):
    entries = {}
    for term, spoken in read_object(path).items():
        if not term.strip() or not isinstance(spoken, str) or not spoken.strip():
            raise ValueError(f"Pronunciations in {path} need a term and a spoken spelling.")
        if "\n" in term or "\n" in spoken or "\r" in term or "\r" in spoken:
            raise ValueError(f"Pronunciation entries in {path} must fit on one line.")
        key = term.strip().casefold()
        if key in entries:
            raise ValueError(f"Pronunciation {term!r} is listed more than once in {path}.")
        entries[key] = spoken.strip()
    return entries


def prepare_script(text, pronunciations, notes, preview_line=None, *, automatic=False):
    lines = text.splitlines()
    automatic_terms = {term for term in INITIALISMS if term.casefold() not in pronunciations} if automatic else set()
    terms = sorted(pronunciations) + sorted(automatic_terms)
    pattern = phrase_pattern(terms, case_sensitive=automatic_terms) if terms else None
    used = {}

    def pronounce(value, record=False):
        if pattern is None:
            return value

        def replace(match):
            term = match[0]
            spoken = pronunciations[term.casefold()] if term not in automatic_terms else " ".join(term.upper())
            if record:
                used[match[0]] = spoken
            return spoken

        return pattern.sub(replace, value)

    directed = {}
    for key, note in notes.items():
        if not key.isascii() or not key.isdecimal() or key.startswith("0"):
            raise ValueError(f"Delivery note {key!r} needs a 1-based script line number.")
        line = int(key)
        if not 1 <= line <= len(lines) or not lines[line - 1].strip():
            raise ValueError(f"Delivery note refers to blank or missing line {line}.")
        if not isinstance(note, dict) or set(note) - {"emphasis", "emotion", "pause_after_ms"}:
            raise ValueError(f"Delivery note for line {line} has an unsupported field.")
        emphasis = note.get("emphasis", [])
        if not isinstance(emphasis, list) or any(
            not isinstance(phrase, str) or not phrase.strip() for phrase in emphasis
        ):
            raise ValueError(f"Emphasis for line {line} must be a list of non-empty phrases.")
        emotion = note.get("emotion")
        if emotion is not None and (not isinstance(emotion, str) or emotion not in EMOTIONS):
            raise ValueError(f"Unrecognized KittenTTS emotion on line {line}.")
        pause = note.get("pause_after_ms")
        if pause is not None and (type(pause) is not int or not 0 <= pause <= 3000):
            raise ValueError(f"Pause after line {line} must be an integer from 0 to 3000 ms.")
        if not (emphasis or emotion or pause is not None):
            continue
        spoken = pronounce(lines[line - 1].strip())
        prompt = spoken
        if emphasis:
            phrases = {pronounce(phrase.strip()).casefold() for phrase in emphasis}
            marked = set()

            def mark(match):
                marked.add(match[0].casefold())
                return f"((({match[0]})))"

            prompt = phrase_pattern(phrases).sub(mark, spoken)
            missing = phrases - marked
            if missing:
                raise ValueError(f"Unmatched or overlapping emphasis on line {line}: {', '.join(sorted(missing))}.")
        if emotion:
            prompt = f"[{emotion}] {prompt}"
        directed[line] = Segment(line, line, spoken, prompt, bool(emotion or emphasis), pause)

    if preview_line is not None and (
        not 1 <= preview_line <= len(lines) or not lines[preview_line - 1].strip()
    ):
        raise ValueError(f"Preview refers to blank or missing line {preview_line}.")

    segments = []
    first = preview_line or 1
    last = preview_line or len(lines)

    def append_plain(start, end):
        while start <= end and not lines[start - 1].strip():
            start += 1
        while end >= start and not lines[end - 1].strip():
            end -= 1
        if start > end:
            return
        block = [line.strip() for line in lines[start - 1:end]]
        value = "\n".join(block)
        spoken = pronounce(value, record=True)
        cue = infer_emphasis(value, start) if automatic else None
        prompt = spoken
        if cue:
            line, phrase, _ = cue
            # Work from the original phrase, then apply the same pronunciation
            # rules inside the emphasis as in the rest of the prompt.
            marked_lines = spoken.split("\n")
            index = line - start
            emphasis = phrase_pattern([pronounce(phrase)])
            marked_lines[index], count = emphasis.subn(
                lambda match: f"((({match[0]})))", marked_lines[index], count=1,
            )
            if count:
                prompt = "\n".join(marked_lines)
            else:
                cue = None
        segments.append(Segment(start, end, spoken, prompt, cue is not None, automatic_emphasis=cue))

    start = first
    for line in sorted(directed.keys()):
        if first <= line <= last:
            append_plain(start, line - 1)
            pronounce(lines[line - 1], record=True)
            segments.append(directed[line])
            start = line + 1
    append_plain(start, last)
    return segments, used
