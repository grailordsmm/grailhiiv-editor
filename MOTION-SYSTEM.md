# Motion system

Start with the [visible evidence in the storyboard](SCENE-PROMPTS.md#timed-storyboard). Choreograph an entry, focal action, reading window and handoff for each beat. Put the primary action first and subordinate overlapping movement. Label the cue and intention in the storyboard. A settled frame can be purposeful during reading or resolution. Review any hold beyond two seconds for a new information beat, intentional quiet or a shorter hold.

- Choose a hard cut for an editorial shift, match the silhouette or framing when an object carries meaning, and use a reveal or transform when the audience needs to see how something changes. Prefer different mechanics when the content changes, such as a hinge, annotation, line draw, crop, match cut or physical settling.
- Give pacing a reason to change. Reveal a new example, step or consequence, or reframe a detail the viewer needs to read. Check for lead-in or transition time where the scene could get to the demonstration sooner. Let purposeful reading and resolution holds settle.
- At 30 fps, try 6–12 frames for a small accent, 12–24 for a reveal, and 24–42 for a physical transformation. Budget a reading window afterward. Retime against actual speech and test the eventual delivery fps. These ranges are starting points.
- Accelerate entries and ease into a legible stop. Use linear timing for rates or accumulated data, and reserve overshoot for material that should visibly rebound. Keep motion legible in the delivery frame and avoid repeated float-ins and decorative looping.
- In Remotion, derive motion from frames. Keep scene clocks local, use named timeline units, and use interactive controls for on-screen text and independently adjustable layers. Keep procedural geometry frame-driven. Store reused design roles and shared props with the relevant production scope.
- Use existing Remotion and RemoCN components when they fit a specific job. Wrap or build editable art when the subject needs custom geometry, timing or illustration. Keep a renderable fallback for effects whose rendering backend is uncertain. [Catalog selection](CATALOG-RESEARCH.md)

## Framing during transforms

- Choose a visible subject anchor and its intended position in master-frame coordinates. For centered artwork, use the center of the full visible subject and align it to the center of the intended region. The full 1080 × 1350 frame is centered at `(540, 675)`. Plan any offset or movement in the storyboard.
- Scale around the intended anchor when it should hold its place. If the effect needs a different pivot, translate the outer group in master-frame coordinates by `planned anchor position − transformed anchor position` on each frame. For a hinged book, use the spine for the page turn and the visible two-page spread to center the open pose. Keep marks and highlights attached to the artwork as it moves.
- Carry the settled anchor across shots that match the same subject. If the next shot deliberately reframes it, plan the destination position and the reason for the change.

For example, scaling to 110% around x = 745 moves a subject anchored at x = 540 to x = 519.5. A +20.5 px translation in the master frame keeps the subject at x = 540.
