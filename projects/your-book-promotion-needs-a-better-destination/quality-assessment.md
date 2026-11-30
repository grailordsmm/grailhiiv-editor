# Quality assessment · Your book promotion needs a better destination

## Instagram profile review · v3

2 December 2026 · Reviewer Codex · Windows, Remotion 4.0.547, Chromium and FFmpeg

The requested mobile Instagram profile is present in S02–S05. All four appearances use the same fictional account. The lesson moves from “A bit of everything.” and the general homepage URL to “Coastal mystery author” and the direct book link. [Review MP4](previews/full-preview.mp4) · [Profile sequence at 390 px](qa/v3/instagram-profile-390.jpg) · [Profile handoffs at 360 px](qa/v3/profile-handoffs-360.jpg) · [Native profile edit](qa/v3/profile-edit-f1004.png)

| Gate | Status | Evidence and remaining checks |
| --- | --- | --- |
| G01 Editorial | Pass · 9/10 | The exact script and previously verified AAC match their v2 hashes. The revised profile supports the spoken Instagram reference and the fictional bio and link edit. |
| G02 Creative direction | Pass · 9/10 | The original amber tap and book art carry into the mobile mockup. The handle, familiar controls and gallery identify the profile, with the bio and URL above the supporting controls. The episode uses Geist Sans and the shared mockup’s own visual style. |
| G03 Storyboard | Pass · 9/10 | Six scenes still span 1,335 frames. The profile opens at f312, the clear profile enters the route at f816 and the two in-place edits occur at f990 and f1004. [Edit decision list](edit-plan.md) |
| G04 Components | Pass · 9/10 | TypeScript check passed. The master opened in Remotion Studio. The master and standalone previews share the visual source. The installed mockup supplies the Instagram layout and website focus. |
| G05 Scenes | Pass for 4:5 review · 9/10 | Inspected encoded native frames, scene boundaries and profile samples at 360 and 390 px. The tap lands on the link icon at (168, 517) with the URL visible. Sampled bio and URL contrast was 6.3:1 or higher. The profile crop across f345/346 differed by 0.003 RGB levels on average, and the book-page crop across f1138/1139 differed by 0.037. [Six scene samples](qa/v3/all-scenes.jpg) |
| G06 Audio | Blocked for release | Copied the original AAC stream. The encoded packet and decoded PCM hashes match v2. The narration WAV, script and word-cue data also match the source hashes taken before this revision. Physical listening and voice clearance remain open. |
| G07 Assembly | Unverified for organic placement | Both muted and audio-enabled browser passes reached the end at 1×. Headless Chromium reported 8 presentation drops out of 1,335 frames on the final audio-enabled pass. The file decoded cleanly. The profile card clears the captions in the native 4:5 frame, and the gallery shows the top of its first row. In-app overlay checks remain open. |
| G08 Export | Pass for review encode · 9/10 | FFprobe verified 1080 × 1350, 30 fps, 1,335 frames, H.264 High with limited-range 8-bit `yuv420p` and BT.709 matrix, transfer and primaries, and AAC LC stereo at 48 kHz. Video is 44.500 s. Both streams decoded to the end without errors. Final approval remains open. |

The retained v3 file is 4,974,991 bytes. Its SHA-256 is `185ae0f56234c25a92e68ccd34064d7ef1eeb21b068144c59625e385537b0949`.

## Review cut v2 baseline

Review cut v2 · 1 December 2026 · Reviewer Codex · Windows, Remotion 4.0.547, Chromium and FFmpeg · Workspace base `9b079f2`

The storyboard approval was recorded on 1 December 2026. The v2 layout was checked on the 1080 × 1350 frame. This section preserves the baseline measurements and pictures. [Before and after](qa/v2/framing-comparison.jpg) · [Quality standards](../../QUALITY-STANDARDS.md)

| Gate | Status | Evidence | Remaining release check |
| --- | --- | --- | --- |
| G01 Editorial | Pass · 9/10 | All eight paragraphs and 117 words match the handover in the source script and the transcription of the encoded AAC. The video uses a fictional book to demonstrate all seven supplied beats. [Script and editorial map](plan.md#editorial-to-production-map) | Cut approval is tracked in G08. |
| G02 Creative direction | Pass · 9/10 | The stalled amber trail and clear purchase route use the same book and illustrative post, profile and page. The larger centered assets and captions use more of the native portrait frame. All art is editable and all rendered type uses Geist Sans. [Framing comparison](qa/v2/framing-comparison.jpg) | Destination overlays are tracked in G07. |
| G03 Storyboard | Pass · 9/10 | Six sequences sum to 1,335 frames at 30 fps. The four solution actions occur within one frame of their measured spoken cues. The profile and book page both demonstrate a concrete edit. The final instruction settles at f1257. [Measured timeline](edit-plan.md) | Preserve the measured tail and cut anchors during any revisions. |
| G04 Components | Pass · 9/10 | The installed RemoCN subtitle component renders all 18 measured phrases. The master and all six standalone scene compositions mounted and rendered. `npm.cmd run typecheck` passed. [Component choices](catalog-research.md) · [Caption cue renders](qa/v2/caption-cues.jpg) | Recheck wrapping after any changes to placement or voice. |
| G05 Scenes | Pass for the 4:5 review cut · 9/10 | Native scene stills cover first, action and hold states. The cover, author profile, empty slot and clean page match across joins. Each enlarged screen reads clearly on both sides of its tap-triggered cut. [Scene previews](qa/v2/scene-previews.jpg) · [Scene evidence](#picture-and-joins) | Platform-specific visibility is tracked in G07. |
| G06 Audio | Blocked for release | The encoded stream and decoded audio match the review take whose transcription contained all 117 words. The mix measures −18.4 LUFS and −6.3 dBTP. The 18 caption phrases fit in at most two lines, with measured caption contrast above 17:1. [Audio and captions](#audio-and-captions) | Run a human headphone and phone-speaker listening pass. Confirm commercial model eligibility and reference-voice rights or use a cleared take. |
| G07 Assembly | Unverified for organic placement | The encoded candidate played through twice at 1× in Chromium. Both passes presented all 1,335 video frames with zero drops. Adjacent master frames and action-to-speech cues were inspected at native dimensions. [Picture](#picture-and-joins) · [Placement](#placement) | Verify actual app overlays on the intended Instagram Reels and TikTok organic viewports. Reframe if an essential element is obscured. |
| G08 Export | Pass for the review encode · 9/10 | FFprobe counted 1,335 frames of H.264 High at 1080 × 1350, 30/1 fps, 4:5 square pixels, limited-range BT.709, and 8-bit `yuv420p`. Audio is AAC LC stereo, 48 kHz. Video lasts 44.500 s and AAC lasts 44.501 s. FFmpeg decoded both streams to the end with zero errors. | Final export requires explicit approval of the review cut and closure of the release gates. |

## Picture and joins

The scene previews use the master’s visual source. Each preview was sampled on the 1080 × 1350 canvas. The first frame states the question. The tap stops short of the gap by f37. The last visible frame, f1334, holds the completed route and instruction beyond the final caption. [Scene preview samples](qa/v2/scene-previews.jpg)

The encoded candidate played in a 1080 × 1350 Chromium viewport at 1× with audio decoding and again with the video element muted. Each pass reached the end, presented all 1,335 frames and reported zero dropped frames or media errors. Physical listening remains a release check.

| Scene | Master evidence |
| --- | --- |
| S01 | f0 opens on the centered book and question. f39 shows the stalled trail and the cropped side posts. [Native frame](qa/v2/opening-f39.png) |
| S02 | f267 shows the author action. f301 presses it on the “visit” cue. f311/312 cuts to the profile. f345 holds the profile ready for S03. |
| S03 | f384 shows the enlarged profile and vague bio. f504/505 cuts from the unrelated links to the general page. f637 and f651 show the reader question and the empty slot. [Native frame](qa/v2/profile-f384.png) |
| S04 | f757, f816, f862 and f919 align the four screen stages to their respective spoken clauses. At f887 the 788 px-wide book page is centered beneath the horizontal route. At f953 the route labels and purchase action read together. [Native frame](qa/v2/book-page-f887.png) |
| S05 | f973 starts on the cluttered profile. f991 and f997 show the original copy clearing before the revised copy appears. f1059/1060 cuts from the link to the crowded page. f1120 shows the clean book page and buy button. |
| S06 | f1139 preserves the clean page and cover. f1289 and f1334 show the book, four-stop route and “Try it as a reader” stacked on the same axis. |

Adjacent frames measured zero pixel translation in the cover at f170/171, author name and avatar at f345/346, dashed purchase slot at f677/678, and cover and buy button at f1138/1139. The f972/973 cut restarts on the cluttered profile for the demonstration. The S04 buy action centers at approximately (540, 984), and the S05–S06 matched action centers at (540, 928).

Ten settled samples of essential art labels measure approximately 7.51:1 to 16.91:1 against their rendered backing. The two visible purchase buttons measure 10.76:1 and 10.70:1. [Action frames](qa/v2/story-beats.jpg) · [Join frames](qa/v2/scene-boundaries.jpg) · [Navigation handoffs](qa/v2/navigation-handoffs.jpg)

## Audio and captions

- Local KittenTTS 2, Ink Explainer, seed 42. The first take measured 47.668 s. The review edit shortened six quiet spans by a total of 0.69 s and applied a 1.072× pitch-preserving tempo adjustment. The normalized stereo WAV is 43.998 s. The track has a short intentional lead-in and a settled visual tail. [Original take report](qa/take-01.review.json) · [Review WAV](../../public/your-book-promotion-needs-a-better-destination/speech.wav)
- Faster-Whisper measured the edited WAV and independently transcribed decoded AAC. Both transcriptions contained all 117 spoken words in order. The source captions retain the approved punctuation. The first cue was corrected to the waveform onset at 197 ms. Subsequent recognized word onsets differed by up to 80 ms between WAV and decoded AAC. The final spoken word was detected through 43.78 s. This combines automated speech alignment with visual timing checks. Subjective delivery and the headphone and phone-speaker pass still need human listening. [Measured word source](../../src/videos/your-book-promotion-needs-a-better-destination/speech-captions.json)
- All 18 rendered cues fit one or two lines at 1080 × 1350. At settled samples, line centers were within 2 px of x = 540 and the caption glyphs occupied y = 1113–1236. End holds cap at 180 ms and stop sooner if the next cue starts. Reading rates range from 14.2 to 21.9 characters per second. Cue 8 at f573 is the fastest and uses two balanced lines. Sampled caption interiors measure 17.15:1 to 17.47:1 against the backing. [Rendered cue sheet](qa/v2/caption-cues.jpg)
- The encoded mix measured −18.4 LUFS integrated, 1.3 LU loudness range and −6.3 dBTP. The SHA-256 of the AAC packets is `af3b4198b9289e79b5c44e4b29493a05008ff096762f2f6e0ed07bb884eb333b`. The SHA-256 of the decoded PCM is `fd2242493f77301b068acb87da791346a7c2c435082480df618588e0f0e8b896`. Both match v1. The voice clearance and applicable commercial registration are open release checks. [Model terms](https://huggingface.co/KittenML/kitten-tts-2/raw/main/LICENSE.md)

## Placement

The v2 layout review uses the requested 1080 × 1350 frame. Organic caption, description, action-rail and crop behavior for Instagram Reels and TikTok require in-app evidence before release. The archived ad-reference simulation depicts v1. [Historical simulation](qa/placement-reference-390.jpg)

## Superseded v2 review file

The v2 file was 4,209,881 bytes. Its SHA-256 was `35bc2d33436ec69766dcb70a0677b3370fe04ec4a3a533bc937a5a3fb51dd082`.
