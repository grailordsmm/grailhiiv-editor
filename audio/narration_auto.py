"""Conservative pronunciation and emphasis cues for English narration."""

import re


# Limit letter-by-letter expansion to known initialisms. All-caps words,
# familiar spoken acronyms, and unknown names go through KittenTTS as written.
INITIALISMS = frozenset("""
AI API AWS B2B B2C CMS CPU CRM CSS CTA CSV DNS FAQ FTP GPU GUI HTML HTTP HTTPS ID
ISBN JSON KPI LLM MFA MP3 MP4 NDA NLP OCR PDF PNG PR QA QR RAM RGB RSS SaaS SDK
SEO SMS SQL SSD SVG TTS UI URL USB UTC UX VAT VPN WAV WCAG XML
""".split())

_WORD = r"[A-Za-z]+(?:[-'’][A-Za-z]+)*"
_FOCUS = re.compile(
    r"\b(?:one|first|single|last|only|next|most important)\s+" + _WORD,
    re.IGNORECASE,
)
_SIGNAL = re.compile(
    r"(?:^|[.!?]\s+)(?:the (?:key|point|lesson) is|remember|focus on|start with|think about)"
    r"\s*:?\s*((?:" + _WORD + r"\s+){0,3}" + _WORD + r")",
    re.IGNORECASE,
)
_QUESTION = re.compile(r"(?:^|[.!?]\s+)[^.!?]*?\?", re.MULTILINE)
_QUESTION_TAIL = re.compile(r"\b(" + _WORD + r"(?:\s+" + _WORD + r"){0,1})[.!?]?$")
_WEAK_ENDINGS = frozenset("a an are at be can did do does for has have is it of on the to was we will you your".split())


def infer_emphasis(text, first_line):
    """Choose one short focus phrase for a contiguous block, with its physical line."""
    for offset, line in enumerate(text.splitlines()):
        signal = _SIGNAL.search(line.strip())
        focus = _FOCUS.search(line)
        question = _QUESTION.search(line)
        if signal:
            words = signal[1].split()
            while words and words[-1].casefold() in _WEAK_ENDINGS:
                words.pop()
            if words:
                return first_line + offset, " ".join(words), "instruction"
        if focus and focus[0].split()[-1].casefold() not in _WEAK_ENDINGS:
            return first_line + offset, focus[0], "focus"
        if question:
            tail = _QUESTION_TAIL.search(question[0].strip())
            if tail and tail[1].split()[-1].casefold() not in _WEAK_ENDINGS:
                phrase = tail[1]
                if phrase.split()[0].casefold() in _WEAK_ENDINGS:
                    phrase = phrase.split()[-1]
                return first_line + offset, phrase, "question"
    return None
