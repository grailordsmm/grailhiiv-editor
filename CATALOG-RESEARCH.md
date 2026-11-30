# Research and select production components

Begin RemoCN research after reviewing the concept under [Creative direction](CREATIVE-DIRECTION.md) and identifying the teaching jobs in the [editorial-to-production map](SCENE-PROMPTS.md#editorial-to-production-mapping). Start with the preferred components or component types in the Content Generator scene pack when supplied. Verify the exact component against the current index and its docs, then compare how well it and the fallback reproduce the approved framing, support the beat and fit the master composition.

## Catalog coverage

Search the full current index across its sections, including adjacent categories and transitions. Read the docs directory for changes. Search by narrative job, physical object and motion, and look at the separate icon gallery. In the project's `catalog-research.md`, record the date, sections searched, queries and any access gaps. [Component index](https://remocn.dev/llms-components.txt) · [Docs directory](https://remocn.dev/llms.txt) · [Icon gallery](https://remocn.dev/docs/icons/gallery)

## Component decisions

Shortlist credible matches for each beat from Product Scenes, Media & Collage, Social, Compositions and Layouts. Compare those with relevant transitions, primitives, shaders, filters, captions, templates and icons. For [editable social profile scenes](REFERENCES.md#editable-social-profile-scenes), look for treatments that accept editable content, such as Phone Scroll with custom children, Button for a verified action and Tabs when the lesson switches views. Compare how clearly candidates can show the planned visual evidence at delivery size, alongside reading time, render cost and editability.

Record a decision in the project’s `catalog-research.md` for every component proposed in the brief or named during review, and for each credible candidate shortlisted for a beat. Give each candidate its own entry with the scene or beat, exact name or slug, evidence reviewed, and a concrete reason for selecting it, ruling it out, or leaving it unverified. For an unverified candidate, record the missing evidence and the fallback if the scene depends on it. For a scene handled by a custom build or existing project treatment, record that choice and why it fits the beat.

Prefer a fitting RemoCN composition, layout, grid or card first, then reuse the relevant RemoCN primitives. Use the supplied or documented fallback when the component falls short. A custom illustration, mockup or graphic can serve the scene on its own or within a RemoCN component. Use custom markup for platform-specific fields, content order or interactions that require it.

| Scene and visual job | Candidate | Decision and reason | Evidence reviewed |
| --- | --- | --- | --- |
| Scene ID and what the viewer needs to see | Exact component name or slug | Selected, ruled out or unverified, with a reason specific to the scene and a fallback if needed | Official component docs, local source, or a preview with a frame or timecode |

See the [book-promotion review](projects/your-book-promotion-needs-a-better-destination/catalog-research.md#follow-up-component-decisions) for worked examples.

## Scene production

Carry the selected treatment into the matching [scene prompt](SCENE-PROMPTS.md#scene-generation). Verify selected slugs, exported names, props, timing, dependencies, registry and docs. Record reuse of an installed component, a new installation or a custom build. Specify settings and fallbacks, including any needed for uncertain GPU features or unavailable assets. [Registry](https://remocn.dev/r/registry.json) · [Installation](https://remocn.dev/docs/getting-started/installation)

When production is authorized, preview the selected treatment with intended content, dimensions and fps. Record the actual component, any substitutions or adaptations and their reasons, and a frame or timecode for the result. Update the catalog decision and scene prompt when a substitution changes the planned treatment. Use the record as evidence for G04 in [Quality standards](QUALITY-STANDARDS.md).
