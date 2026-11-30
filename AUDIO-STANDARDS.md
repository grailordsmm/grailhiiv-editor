# Audio and captions

Use approved inputs. The audio plan identifies voice, music, cues and intended quiet, their owner, source and approval status. Follow the brief when it explicitly calls for a text-led, silent or music-free production. Treat a missing required asset as a release blocker.

## Narration and mix

- For authorized production that needs generated narration, use the local KittenTTS 2 Ink Explainer default with the approved script. Use the brief's supplied recording or specified voice when provided. The local narration command prepares pronunciation, expression and reference-based timing from the approved script. Keep its transcript and delivery report with the project audio review, check flagged wording and audible delivery, and align the timeline and captions to the accepted take. See [Local narration](audio/README.md).
- Keep the approved wording, delivery language and pronunciation. Review the actual take against the script and record discrepancies. Request approval for editorial edits. Edit around breaths and natural cadence, and retime visuals to the recorded take. Verify that the full last sentence is audible.
- Keep voice, music and effects separately editable. Fit the music to the spoken cadence, begin around 18–24 dB below speech where they overlap, and adjust through listening. Duck or remove energy where it conflicts with intelligibility. Spot sound effects to visible actions, preserve headroom and avoid abrupt cuts, clicks and double playback.
- Default social review target is **−18 LUFS integrated ±2 LU** and **≤−1 dBTP** on the encoded mix. Record destination-specific targets when supplied. Use headphones and a phone speaker, and verify the actual exported file. Record mix measurements and listen across the densest line, joins, effect cues, and tail.

## Measured caption synchronisation

1. Align the exact delivered audio to the transcript with measured word starts and ends. Machine timing is a first pass. Listen and correct substitutions, dropped words, proper names, silence and onset/offset errors before release.
2. Group natural phrases into two lines at most. Aim for 12–18 characters per second where speech permits. Measure longer phrases for readability and regroup if needed. Compare cue in/out to the audio waveform and listening. Target a start within approximately 100 ms of its first word and an end close to the last spoken word with at most 200 ms of reading tail, shortened where it would overlap the next cue.
3. Use a steady, high-contrast plate in the project caption zone. Center the caption block and its lines on the delivery canvas by default, at x = 540 for a 1080 px-wide master. Allow clearance below the main visual and within the frame. Inspect the longest cue and every cut at native delivery dimensions. Verify playback-overlay clearance for each required placement. Provide a timed source and a sidecar when required. An intentional phrase-caption style can use the tracked word timing internally.
4. Give the master one caption owner. Label estimated captions as provisional in review material. Record the timing method, amendments, and whether alignment was hand-checked. See [Quality assurance](QUALITY-ASSURANCE.md).
