# GrailHiiv Editor

Produce faceless educational motion graphics in an editable Remotion project. Plan the [opening, progression and payoff](CREATIVE-DIRECTION.md#opening-progression-and-payoff) around the viewer’s question and a concrete visual demonstration. Carry each beat’s visible evidence from the [storyboard](SCENE-PROMPTS.md#timed-storyboard) through [scene generation](SCENE-PROMPTS.md#scene-generation) and [rendered review](QUALITY-ASSURANCE.md#visual-storytelling). Select RemoCN components after choosing the visual concept.

## Start and review

Send `Start video` for the [brief prompt](START-VIDEO.md), send a topic or script directly, or bring a [handover from the GrailHiiv Content Generator](SCENE-PROMPTS.md#content-generator-handover). A topic or script is enough to start planning. Refer to scene IDs when reviewing storyboard images and to scene IDs and timecodes when reviewing renders.

The Content Generator develops the topic, script, creative and art direction, and a scene pack that starts with RemoCN treatments. It uses ChatGPT image generation to show the visual storyboard. Review and approve the script, storyboard images and scene prompts there, then use `Generate Codex handover` to bring the approved versions into the Editor.

The Editor uses the approved storyboard as the primary visual reference. It verifies the proposed components, plans frame timing and scene joins, and writes the Remotion build prompts. In production, it builds editable scenes, designs motion, syncs narration and captions, and handles assembly, rendering and quality review. For direct briefs, it develops any visual direction the brief leaves open. See [Creative direction](CREATIVE-DIRECTION.md#interpreting-the-editorial-handover).

Run `npm ci`, `npm run typecheck` and `npm run dev` from the repository root. In Studio, `SetupCheck` tests the local RemoCN setup. Select a project composition to see an actual scene or master. Relevant skills are in `.agents/skills/`. Registry and bundler configuration already exist. The [written handover example](EXAMPLE.md) shows how editorial beats map to production scenes.

For videos that need generated narration, use `npm run narration -- <script.txt> <take.wav>`. The default is the local Ink Explainer voice. See [Local narration](audio/README.md) for setup and the Remotion handoff.

## Workflow and document ownership

| Owner | Canonical document | Decision or output |
| --- | --- | --- |
| Workflow owner | [AGENTS.md](AGENTS.md), [START-VIDEO.md](START-VIDEO.md) | Stage authorization and brief intake |
| Producer | [QUALITY-STANDARDS.md](QUALITY-STANDARDS.md) | Stage gates, scoring and release policy |
| Editor and creative lead | [CREATIVE-DIRECTION.md](CREATIVE-DIRECTION.md) | Handover interpretation, hook, visual concept, story art, hierarchy and placement |
| Brand lead | [BRAND-SYSTEM.md](BRAND-SYSTEM.md), [VIDEO-THEME.md](VIDEO-THEME.md) | Unbranded video, Geist and the shared dark palette |
| Creative lead | [REFERENCES.md](REFERENCES.md) | Source provenance, reference analysis and asset approval |
| Motion designer | [MOTION-SYSTEM.md](MOTION-SYSTEM.md), [CATALOG-RESEARCH.md](CATALOG-RESEARCH.md) | Motion grammar and component research record respectively |
| Storyboard editor | [SCENE-PROMPTS.md](SCENE-PROMPTS.md) | Visual storyboard intake, editorial-to-production map, timed production storyboard and standalone Remotion prompts |
| Audio editor | [AUDIO-STANDARDS.md](AUDIO-STANDARDS.md) | Narration, mix, measured captions and asset requirements |
| Assembly editor | [STITCHING.md](STITCHING.md) | Master geometry, timing, assembly and encoding |
| Reviewer | [QUALITY-ASSURANCE.md](QUALITY-ASSURANCE.md) | Repeatable measurements and evidence log |

One person can fill several roles. Keep the authoritative requirement with its owner and link to it elsewhere. The Editor's production path is handover or direct brief → editorial and creative review → beat mapping, timed production storyboard and catalog → planning review → authorized scene production and rendered review → approved audio and captions → assembled review → export verification → user approval.

Keep each packet in `projects/<topic-slug>/` with `plan.md`, `catalog-research.md`, `scene-prompts/`, `edit-plan.md`, and the assessment. Keep QA evidence beside the assessment and follow [Stitching](STITCHING.md) for the single retained review cut or approved export. Use approved local assets in `public/` and maintain asset provenance in the project packet.
