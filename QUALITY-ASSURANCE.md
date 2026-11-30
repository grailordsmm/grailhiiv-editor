# Quality assurance

Use the scoring and stage owners in [Quality standards](QUALITY-STANDARDS.md). Record the exact artifact, reviewer, version or hash, date, and test environment. States are Pass, Fail, Unverified, Blocked or approved N/A.

1. **Before render.** For G01–G03, trace the editorial brief, explicit user requirements and documented assumptions through the approved concept, [editorial-to-production map](SCENE-PROMPTS.md#editorial-to-production-mapping) and timed production storyboard. For a Content Generator handover, check the recorded approvals for the script, storyboard version and scene prompts. Verify that the source frames are mapped to production scenes and that planning review addressed material departures from approved direction. For G03, check that the timed storyboard and each corresponding Remotion prompt identify visible evidence, its cue and time to read the result for every teaching beat. For G04, check that named and shortlisted components have individual [catalog decisions](CATALOG-RESEARCH.md#component-decisions) and that each prompt names the chosen treatment. Confirm approved copy and sources, [unbranded presentation and Geist](BRAND-SYSTEM.md), complete asset manifest, focal progression, entry/exit continuity, native delivery dimensions, and planned visual and caption bounds. Run `npm run typecheck`. Check that scene preview and master use the same source and verify inclusive-in/exclusive-out math.
2. **Scene renders.** For G04, verify the component or custom treatment in the preview and record any substitution with its reason and frame evidence. Inspect first and last, peak action, longest text, darkest and brightest type, embedded text, absence of GrailHiiv logo and visible name, compliance with the [header and footer rule](CREATIVE-DIRECTION.md), and screenshots immediately before and after each join. For G05, compare the actual scene with the approved creative concept and [palette](VIDEO-THEME.md). Apply the [visual storytelling check](#visual-storytelling) and the [framing check](#framing-and-continuity). Measure essential-type contrast across changing backgrounds and verify the crop and overlays for each required placement.
3. **Audio and captions.** Inspect actual voiced clip or mix. Compare transcript and scene boundaries to audible speech. Spot-check every cue in/out against the word-level source and inspect line lengths, reading speed and captions near scene cuts. Listen through the mix with headphones and a phone speaker and verify loudness and peak after encoding. Use the targets in [Audio standards](AUDIO-STANDARDS.md).
4. **Master and export.** Play through the actual encoded file once with sound and once muted. For G07, apply the [opening and payoff check](#opening-and-payoff) to the assembled cut. Check that key visual actions land on their planned cues and that each result can be read before or across the next cut. Record any mismatch with its timecode and effect on comprehension. Verify H.264/aac where expected, pixel format, color metadata where specified, dimensions, fps, indexed frames, audio duration, and zero decoding errors. Compare the latest approved cut and confirm the intended tail. Record attached previews or frame evidence and any test that could not run.

```powershell
ffprobe -v error -count_frames -show_streams -show_format -of json $preview
ffmpeg -v error -xerror -i $preview -f null NUL
ffmpeg -hide_banner -i $preview -vn -af 'ebur128=peak=true' -f null NUL
```

For each gate include **status, score or unverified, artifact, frame/time or measured result, issue, required correction**. Inspect the actual resolved pixels and streams as well as the source. Keep candidate evidence and approval records; place the final export only after the release checks and user approval.

## Opening and payoff

Check the rendered first frame and first three seconds muted. Identify the specific audience problem or result and what the viewer can expect to learn. For voiced cuts, play the opening with sound to verify that the picture, spoken line and any hook copy support the same promise. Record where the first useful evidence appears, where the promise is fulfilled and where any approved next action is communicated. If the opening creates a question or the ending loops, confirm that the answer is clear before the viewer moves on.

## Visual storytelling

When an approved visual storyboard is supplied, compare its images or panels with the corresponding rendered states at delivery size. Check the focal subject, composition, hierarchy, art direction and continuity. In G05, record the storyboard version and panel, the rendered frame or timecode, and any approved changes or corrections needed.

Play the actual scene at normal speed, muted, at the intended viewing size. For a voiced beat, hide or cover its narration captions for this pass and keep the art, interface labels and teaching copy visible. Read text-led beats with their intended on-screen copy. For each teaching beat, identify the visible action, detail or comparison and state what it shows. Compare that observation with the storyboarded takeaway, then use the full scene to check the cue and reading window.

Record the frame or timecode of the evidence and its readable result in G05. Pass this check when each teaching beat makes the intended point visible and gives the viewer time to read it. If a beat falls short, record what the viewer is missing, revise the treatment and recheck the rendered scene at viewing size.

## Framing and continuity

Review first, peak-action and settled frames at native delivery dimensions. Check the visual group and caption centerlines, visual balance along both axes, and clearance between type and artwork. Check top, bottom and side margins against the intended composition and look for clipping, overflow and unused space.

Compare the [planned anchor](MOTION-SYSTEM.md#framing-during-transforms) with the subject’s visible position before, during and at the end of a move, including peak zoom and the settled hold where applicable. For matching shots, compare the frames immediately before and after the cut in the assembled master. Record frame numbers and the measured offset for any unplanned drift or jump, then correct it before the affected gate passes.

## Published performance

When evaluating a published cut with available analytics, use the project's planned objective and primary measure. Record the post and variant, platform and placement, measurement window and any denominator used for rates. Use early-view and watch metrics to examine the hook and pacing, and actions such as saves, shares, profile visits or qualified inquiries to evaluate the stated objective where measurable. When citing Shorts metrics, use the platform's definitions for stayed to watch, engaged views and average percentage viewed. [YouTube Help on content performance](https://support.google.com/youtube/answer/12220281?hl=en)

Treat organic variant comparisons as directional evidence. Compare similar placements and reporting windows and note differences in audience, promotion or timing that could affect the result. Use an early drop to inspect the first visual and opening promise, a middle drop to inspect repeated information or a delayed example, and weak action relative to viewing to inspect the offer or CTA path. Record the observation and a proposed next test. Label audience performance as unmeasured when analytics are unavailable. The release review evaluates the rendered creative.
