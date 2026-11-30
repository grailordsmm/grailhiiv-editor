# Storyboard and scene planning packet

Use [Creative direction](CREATIVE-DIRECTION.md) to interpret the approved visual direction or develop it for an open brief. Record the brief’s source, supplied editorial inputs, explicit user requirements and any planning assumptions in `plan.md`. Keep exact supplied narration in the packet or link to its verbatim source. Label proposed script or screen copy and estimated timing as draft.

## Content Generator handover

The Content Generator uses ChatGPT image generation to produce a visual storyboard for review. Bring the approved script and actual storyboard images into the Editor as one sheet with labeled panels or as separate scene images. Match each panel to the [delivery aspect ratio](STITCHING.md), 4:5 by default. Apply the approved art direction, including the [unbranded visual system and Geist Sans](BRAND-SYSTEM.md) and the [shared dark palette](VIDEO-THEME.md) by default.

Include the scene breakdown and its per-scene prompts. For each scene, supply the scene ID, narrative beat, purpose, preferred RemoCN component or type and why it fits, fallback build approach, technical image-generation prompt and continuity notes. Capture the layout and visual hierarchy in the prompt and use the continuity notes to explain what carries across scenes in the palette, typography, spacing or movement. The Editor uses those inputs to write the standalone Remotion build prompts below.

In `plan.md`, record the storyboard version, image files or accessible links, and how the panels correspond to the scene pack. Record approval status for the script, images and scene prompts. Record inaccessible inputs and use available material for provisional planning. Review the approved frames needed for a scene before implementing it. For a direct topic or script brief, use the available visual references and develop the missing direction during planning.

## Editorial-to-production mapping

Add this map to `plan.md` before the timed production storyboard. Use it to brief [Catalog research](CATALOG-RESEARCH.md) and carry the selected treatments into the timed plan. Enter `None supplied` for beats without supplied visual direction.

| Narrative beat | Supplied visual direction | Refined production direction | Decision and reason |
| --- | --- | --- | --- |
| Beat label or script cue and what the viewer should learn | Storyboard image or panel and scene pack ID, or written suggestion | Production scene ID, subject, focal action and information change | What carries into production, any adaptation and its reason, and the review decision for any material departure from approved direction |

## Opening and payoff plan

Use [Creative direction](CREATIVE-DIRECTION.md#opening-progression-and-payoff) to record the audience, central promise and story structure in `plan.md` before timing the storyboard. Name what the audience sees on the first frame, what it understands by three seconds, and the visual example that starts delivering value. Include the opening narration or text-led cue, any on-screen hook copy, and any sound cue that supports the action. Carry supplied narration into the plan verbatim.

Identify what new information or evidence advances the lesson, where the opening promise is fulfilled, and the viewer's one primary next action if the brief calls for one. For a publishing objective, record the primary performance measure and source where known. Note the rationale for an optional re-hook or loop.

## Timed storyboard

Use the supplied scene breakdown when available as the starting point for the timed production storyboard. Set scene boundaries, local and master frame ranges, cues and transitions based on narrative flow, reading time and narration. A scene can cover several beats, and a beat can span several scenes. Keep the links to their beats and source panels when splitting or combining scenes. For framing-sensitive moves or matching shots, specify the visible subject anchor and its planned position or path under [Framing during transforms](MOTION-SYSTEM.md#framing-during-transforms).

For each teaching beat, name what the viewer should infer and what they will see that supports it. Record the starting state, what changes or comes into focus, the spoken or visual cue, and the result with its reading window. For a static beat, identify the visible detail or comparison and how long it needs to read. Use distinct entries for the beats within a scene where they carry different cues or takeaways.

| Scene and beats | Local and master frames | Narration/copy | Visible evidence and cue | Join |
| --- | --- | --- | --- | --- |
| Scene ID, beat labels, purpose in the story and viewer takeaway | Inclusive in, exclusive out | Exact lines and timing status | Starting state, visible change or comparison, trigger, result and reading window | Final pose, destination pose and transition owner |

Start from the [shared dark palette](VIDEO-THEME.md) and record the exact colors, subject artwork colors and any approved overrides. Include the assets, platform check plan, audio and caption approach, [catalog decisions](CATALOG-RESEARCH.md#component-decisions) and a preliminary edit decision list. Record input provenance, approval status and release dependencies. One prompt per scene must be pasteable without reading other scene prompts. Carry the selected treatment, settings and fallback from the catalog decision into the Build field.

Apply the default treatment and asset rules when choosing the visuals for each scene. [Video theme](VIDEO-THEME.md) [References and asset provenance](REFERENCES.md)

For scenes that teach a real social profile, website or app interface, use [automatic reference collection](REFERENCES.md#automatic-reference-collection) during planning. Cite the capture and relevant view in the scene prompt, and name the visible control or content it supports. For [editable social profile scenes](REFERENCES.md#editable-social-profile-scenes), map the verified fields and actions to the layers that will render. Record a missing required capture as an input gap.

## Scene generation

For authorized production, build the visible evidence from the approved Remotion scene prompt. Recreate the approved visual direction with editable layers and the selected components. Put the planned action or reveal on the named cue, make the relevant object or field readable, and hold the result through its reading window. Use the approved color values from the prompt. Keep narration captions independently hideable in the preview when the renderer supports it so the visual storytelling check can preserve the labels and copy that belong to the demonstration.

```text
Build only [ID and title] as an editable Remotion scene.
Objective and audience: [purpose in the story, what the scene adds, and what
the viewer should understand].
Visual reference when supplied: [approved storyboard version and image or
panel, intended subject, layout and art direction, and any approved changes].
Visual evidence by beat: [what the viewer can infer from the picture, which
detail or state shows it, what cues it, and the result to hold for reading].
Build these details and changes into the picture at their stated cues.
Opening or payoff when applicable: [for the opening, first frame, promise by
three seconds and early evidence. For the ending, visible resolution and any
approved next action].
Format: [canvas, fps, local frame bounds, master interval].
Shared style: [exact values and roles from the shared dark palette or approved
palette override, Geist hierarchy, unbranded presentation, spacing, artwork,
safe areas and caption zone].
Scene layout: [dominant object's center and bounds on the delivery canvas,
reading order, top/bottom/side spacing, artwork bleed, text tied to the action,
and centered caption bounds. Follow Creative direction for edge treatment and
include only text and interface elements that serve the beat].
Exact screen copy: [text including meaningful line breaks].
Exact narration or text-led status: [copy, measured or provisional cues].
Assets: [source, licensing/approval and path or explicit missing input].
Build: [custom subject art or verified RemoCN slug, docs, settings and fallback].
Motion: [first visible state, entry/main action/hand-off triggers in local
frames, easing or mechanic, reading window, clear last frame].
Framing: [for zooms, shape changes or matched shots, visible landmark and
master-frame anchor or path, with intended settled and handoff positions].
Audio and captions: [local and master ownership, cue point, approval and timing].
Keep narration captions hideable for the scene review when present.
Join: [precise cut or transition, matching object, handles if any].
Deliver: [editable source, preview, evidence and readable-result frames or
timecodes for each beat, and unresolved inputs].
Review at normal speed and delivery viewing size, muted. Hide narration
captions for this pass and keep in-scene labels and teaching copy visible.
Check each beat against the intended takeaway, cue and reading window.
Check cue sync, framing, type, caption clearance and placement in the full preview.
```

Before sending the packet, reconcile scene boundaries, claims, input approvals, on-screen reading time and the component choices in each prompt. After rendering, run the [visual storytelling review](QUALITY-ASSURANCE.md#visual-storytelling), including comparison with approved frames when supplied. Revise and review a treatment when the rendered beat falls short of the intended takeaway. Reconcile the prompts, timed storyboard, beat map and catalog decisions with the implemented timing and visuals. Retain the supplied storyboard, scene pack and any original suggestions with the plan.

## Hook variants

When the brief calls for creative testing, give each proposed opening its own ID and describe the difference in its first frame, focal reveal or approved wording. Use the established visual style for each version. For authorized variants, reuse the body and the same close, keep overall duration comparable, and record each opening's handoff frame in the edit plan. Check the actual first three seconds and the join into the common body for every delivered variant. Compare published results under [Published performance](QUALITY-ASSURANCE.md#published-performance) when data is available.
