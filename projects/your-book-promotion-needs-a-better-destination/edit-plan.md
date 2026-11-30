# Edit decision list · Your book promotion needs a better destination

Review cut v3 · 2 December 2026 · Mobile Instagram profile and measured narration timing

**Master** `YourBookPromotionNeedsABetterDestination` · 1080 × 1350 · 30 fps · 1,335 frames · 44.50 s. The master and the six standalone previews use the same scene source in Remotion.

| Scene and preview composition | Local in/out | Usable frames | Master in/out | Master time | Incoming join |
| --- | --- | ---: | --- | --- | --- |
| S01 · `BetterDestinationS01` | [0, 171) | 171 | [0, 171) | 00:00.00–00:05.70 | Opening cover and path gap on f0. |
| S02 · `BetterDestinationS02` | [0, 175) | 175 | [171, 346) | 00:05.70–00:11.53 | Cover centered at (540, 640) across f170/171. |
| S03 · `BetterDestinationS03` | [0, 332) | 332 | [346, 678) | 00:11.53–00:22.60 | Same Instagram profile, avatar, bio and homepage link across f345/346. |
| S04 · `BetterDestinationS04` | [0, 295) | 295 | [678, 973) | 00:22.60–00:32.43 | Empty purchase slot centered at (686, 846) across f677/678. |
| S05 · `BetterDestinationS05` | [0, 166) | 166 | [973, 1139) | 00:32.43–00:37.97 | Editorial cut from the four-step route to the original Instagram profile at f972/973. |
| S06 · `BetterDestinationS06` | [0, 196) | 196 | [1139, 1335) | 00:37.97–00:44.50 | Cover at (540, 523) and purchase action at (540, 928) across f1138/1139. |

171 + 175 + 332 + 295 + 166 + 196 = **1,335 frames** with zero overlap. The out frame is exclusive. The final visible frame is f1334. Cuts on measured phrase starts use the frame at or just before onset.

## Picture cues and narration

| Event | Local frame | Master frame and time | Narration or action |
| --- | ---: | --- | --- |
| Voice opens | S01 f6 | f6 · 00:00.20 | The mix first crosses −42 dBFS at 0.197 s. |
| Discovery tap | S02 f130 | f301 · 00:10.03 | “Visit” begins at 10.06 s. |
| Profile opens | S02 f141 | f312 · 00:10.40 | Cut from the feed to the author profile after the tap. |
| General page opens | S03 f159 | f505 · 00:16.83 | Cut from the Instagram bio’s homepage link to the general page. |
| Consequence | S03 f192 | f538 · 00:17.93 | “You've created interest” begins at 17.96 s. The trail stalls on the general page. |
| Solution opens | S04 f0 | f678 · 00:22.60 | “Instead” begins at 22.60 s. |
| Post | S04 f79 | f757 · 00:25.23 | “An engaging social media post” begins at 25.26 s. |
| Profile | S04 f138 | f816 · 00:27.20 | “A clear author profile” begins at 27.20 s. The revised Instagram bio and direct book link are visible. |
| Book page | S04 f184 | f862 · 00:28.73 | “A dedicated book landing page” begins at 28.76 s. |
| Purchase | S04 f241 | f919 · 00:30.63 | “And an easy way to purchase” begins at 30.66 s. |
| Profile bio edit | S05 f17 | f990 · 00:33.00 | The vague bio changes to “Coastal mystery author”. |
| Profile link edit | S05 f31 | f1004 · 00:33.47 | The homepage URL becomes the direct link `mirafenwick.example/glasswick`. |
| Profile-to-page cut | S05 f87 | f1060 · 00:35.33 | “Review” begins at 35.34 s as the book link opens the page. |
| Closing prompt settles | S06 f118 | f1257 · 00:41.90 | The four steps and “Try it as a reader” are fully visible. |
| Voice end and final hold | S06 f175 | f1314 · 00:43.80 | The last word ends at 43.78 s in the alignment. The settled art holds through f1334. |

The Ink Explainer take uses the exact 117-word script. It was edited around six quiet spans and retimed with pitch preservation. The 43.998-second WAV and the measured word timings drive the master. The standalone previews use the matching audio intervals and offset captions.

## Assembly and retained files

- [Review MP4](previews/full-preview.mp4) uses H.264 and AAC. The [production assessment](quality-assessment.md) records encoded stream and playback evidence together with release gates.
- [Editable source](../../src/videos/your-book-promotion-needs-a-better-destination/index.tsx), [scene timing](../../src/videos/your-book-promotion-needs-a-better-destination/timing.json), [spoken-word timing](../../src/videos/your-book-promotion-needs-a-better-destination/speech-captions.json) and [review WAV](../../public/your-book-promotion-needs-a-better-destination/speech.wav) accompany the cut.
- Explicit review-cut approval is pending. The final export belongs in `exports/` after release verification. Remove the superseded review MP4 after verifying that export. [Stitching standard](../../STITCHING.md)
