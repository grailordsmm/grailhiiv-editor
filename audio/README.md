# Local narration

Ink Explainer is the default voice for generated narration. The editor uses the full KittenTTS 2 model on the CPU with packed weights, its default audio decoder and the stable preset. It conditions on the reference recording and its transcript.

## Generate a take

Save the approved narration as UTF-8 plain text. Run the narration command from the editor root.

```powershell
npm run narration -- projects/my-topic/narration.txt .narration/my-topic/take-01.wav
```

A plain script is enough. For English narration, the editor automatically prepares common initialisms such as PDF and ISBN for speech and uses KittenTTS text normalization for numbers, dates, and similar written forms. It infers light emphasis from cues such as a question, an instruction, or a focus phrase. The script stays intact for captions and editing. The report records the pronunciation rules and emphasis chosen for the take.

The editor measures Ink Explainer's articulation pace, inter-word and sentence pauses, and voiced pitch. It uses the reference pauses for synthesis joins and applies a pitch-preserving tempo adjustment of up to 6% when there is enough same-language speech and the wording check is close. For a continuously synthesized take, it can also shorten long sentence pauses where the audio is quiet. It rechecks the transcript after timing edits and keeps pause edits only when the measured timing moves closer to the reference. Pitch is measured for comparison.

When the first transcript has differences or synthesis produces unusable audio, the editor tries one alternate take. It drops inferred emphasis or uses a different seed, while preserving saved overrides. It keeps the alternate only when the wording check improves or the first take was unusable. Each WAV gets a companion file such as `take-01.review.json` with the transcript, any remaining differences, the synthesis attempts, and the delivery measurements. Unfamiliar names and exact vocal inflection require listening to verify. Follow the [Audio standards](../AUDIO-STANDARDS.md) when accepting and using a take.

Use a new WAV path for each take. The default seed is 42. The first generation downloads KittenTTS and the Faster-Whisper `small` transcription model. After that, set `$env:HF_HUB_OFFLINE = '1'` in PowerShell to generate and review from the cache. The reference, script, and generated take are processed locally.

Place the accepted WAV in `public/<topic-slug>/speech.wav` and load it via Remotion's `staticFile`. Retime the composition and align captions against that exact take. Record the voice, selected seed, and take in the project audio plan.

## Optional overrides

An existing `.narration/pronunciation.json` or a dictionary supplied via `--pronunciations path/to/pronunciation.json` overrides automatic pronunciation for matching whole terms and phrases. Custom matches ignore case.

```json
{
  "API": "A P I"
}
```

If a script has a `narration.delivery.json` file beside `narration.txt`, or you pass `--delivery path/to/delivery.json`, notes take priority on the specified lines. Each key is a physical script line number starting at 1, counting blank lines.

```json
{
  "1": {
    "emphasis": ["one book"],
    "pause_after_ms": 350
  },
  "3": {
    "emotion": "contemplative"
  }
}
```

Use phrases from that line for `emphasis` and a duration of 0 to 3000 ms for `pause_after_ms`. The timing pass preserves these explicit pauses. The stable preset supports the documented [KittenTTS emotion tags](https://github.com/KittenML/KittenTTS/blob/main/docs/voices-and-expression.md#emotion).

Use `--line 1` to generate only that line, `--measure-only` to check the model's pacing without timing edits, or `--language en` to guide Whisper on a short or ambiguous take. Use `--no-automatic-cues` to use saved pronunciation and delivery cues only and skip the alternate take.

## Set up another Windows checkout

Use Python 3.12 and FFmpeg. Create the narration environment from the editor root.

```powershell
py -3.12 -m venv .narration-venv
& ./.narration-venv/Scripts/python.exe -m pip install torch torchaudio --index-url https://download.pytorch.org/whl/cpu
& ./.narration-venv/Scripts/python.exe -m pip install -r audio/requirements.txt
```

Copy the local `.narration/ink-explainer.wav` and `.narration/ink-explainer.txt` into the new checkout. FFmpeg can recreate the reference WAV from the supplied MP3.

```powershell
New-Item -ItemType Directory -Force .narration | Out-Null
ffmpeg -n -i "C:/Users/Gbeltran/Downloads/ink-explainer.mp3" -ss 3.8 -t 15.25 -map 0:a:0 -ac 1 -ar 24000 -c:a pcm_s16le .narration/ink-explainer.wav
```

Save the verbatim transcript of that excerpt as `.narration/ink-explainer.txt`. Git excludes the local reference, transcript and Python environment.

KittenTTS source code and model weights have separate terms. The model license calls for registration for commercial use. [KittenTTS source](https://github.com/KittenML/KittenTTS) · [Model license](https://huggingface.co/KittenML/kitten-tts-2/blob/main/LICENSE.md)
