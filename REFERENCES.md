# References and asset provenance

Start with assets and references explicitly supplied or approved for the current video. Treat descriptive guidance and examples as creative evidence. Confirm the right to use the actual media before incorporation, including music, fonts, logos, artwork and recorded voice. Unapproved reference media can inform craft without becoming production footage.

Use the [approved ChatGPT storyboard frames](SCENE-PROMPTS.md#content-generator-handover) as visual references for scenes built with editable text, icons, shapes and RemoCN components. Record any generated image approved for inclusion in the video in the asset manifest. Generate new images for the render or use stock photography only when the user explicitly requests it. Use supplied media in the role assigned by the brief.

Record source link or local filename, creator/owner, access date, status, timecode or frame, technique observed, how it translates to the story, and rights or approval details for anything incorporated. Record inaccessible material as such. Use the internal [book benchmark](EXAMPLE.md) as a worked revision under review and retain its gate status in the project assessment.

## Social profiles, websites and app screens

- When a scene teaches viewers to find, edit or use a real interface, collect a current capture of the relevant profile, page or editor as evidence. Use an approved example if the lesson is platform-wide. Check first-party documentation for how a feature works and verify that the relevant account type and device offer the control being taught.
- Record the source URL or supplied asset, capture date, platform view (native app, mobile web or desktop), and any relevant account type or sign-in state. Keep teaching annotations and proposed copy visibly distinct from verified interface labels.
- For an actual before-and-after demonstration, verify both states from real captures. Label staging and proposed states where they appear. If a required state or edit path cannot be verified, record the gap and use a verified example of the same feature where it meets the lesson's objective.

### Editable social profile scenes

- Before storyboarding, verify the view the lesson teaches. For an Instagram app profile, inspect a current capture from the installed app. Inspect the public-facing view when teaching what visitors see and the signed-in edit screen when showing how to make a change. Mobile browser pages and publisher previews support research within their own scope. Mark the native layout as pending if a current device capture is missing.
- Keep social-profile captures in the research packet. Compose reusable profile mockups from editable RemoCN elements and Remotion text, images and panels. Supply each account's verified identity, bio, link, visible actions and relevant media as props. Reuse the composition for other accounts when the verified layout fits, and adapt it for platform-specific fields and actions. Give the scene its own typography, spacing and color treatment while retaining the labels and relationships the lesson depends on.

The [social profile component library](src/components/social-profiles/README.md) includes Facebook Pages, Instagram, X, YouTube, TikTok, Bluesky and LinkedIn Pages. Its desktop and mobile previews are available under **SocialProfiles** in Remotion Studio.

## Automatic reference collection

During planning, the editor identifies the screens each beat needs, searches for the sources and collects the captures. A topic or script is enough to start. If the brief names a specific account, site or app, resolve it from its official site or publisher listing and follow the links to the actual screen. Add suitable examples from the sources below when the brief is general.

| Subject | Where to look |
| --- | --- |
| Social profiles | The account's official site and verified outbound links, the live public profile, or an approved account for edit screens. Use the platform's help center to confirm how a control works. |
| Websites | Live pages from the owner or publisher, or an approved preview or staging site when the scene needs an actual edit or a changed state. |
| Apps | The publisher's help center, release notes, official demo and App Store or Google Play listing. Use a connected device or emulator with an authorized session when the lesson needs a current native screen or interaction. |

**Capture web references.** For pages that permit automated access, use Chrome and `npm run capture:references -- projects/<topic-slug>/reference-targets.json`. Create the target list in the project packet. For each target, specify `id`, the `url`, and `expectedText` (an exact visible label identifying the requested screen). Add `device` (`desktop` or `mobile`), a verified `expectedUrl` for a known redirect, or a `cropSelector` for a specific visible element when needed. The mobile setting captures a mobile-sized web browser. Use only shareable URLs without credentials or session keys.

```json
[
  {
    "id": "author-book-list",
    "url": "https://www.brandonsanderson.com/pages/books-and-art",
    "expectedText": "BOOKS",
    "device": "desktop"
  }
]
```

Each run saves images and `report.json` beside the target list under `reference-captures/`. The report records the requested and final URLs, capture time, viewport and blocked or unavailable screens. Inspect every image for the actual name, relevant control and any overlay before citing it in the storyboard. Keep production selections subject to the asset approval above.

**Capture restricted screens.** If automated access is permitted and an approved account is needed, `npm run capture:references -- --sign-in <url>` opens a dedicated Chrome profile for sign-in. Close that window after signing in, then pass `--signed-in` before the manifest path. Use an approved interactive browser session where the platform requires it. Use publisher materials as references or record a missing screen when the required account, native device or view is unavailable. App-store images can inform composition and show the publisher's example, with the listing retained as their source.

| Reference | Scope | Technique | Use |
| --- | --- | --- | --- |
| `vid-ref-1.mp4` · AI Labs · supplied locally · reviewed 2 December 2026 | Style reference | `00:08.10–00:13.90` uses a near-black canvas, charcoal panels and slate tracks. The usage meter changes color when it reaches the limit. | Canvas, panel and rule colors for the [shared palette](VIDEO-THEME.md). The meter is a reference for progressive diagrams. |
| `vid-ref-2.mp4` · AI Labs · supplied locally · reviewed 2 December 2026 | Style reference | `00:06.40–00:09.60` places violet and warm coral product art on the same near-black field, then changes scale to emphasize one card. | Accent colors for the [shared palette](VIDEO-THEME.md). Keep saturated color concentrated in the subject art or focal action. |
| *Short-form video best practices in 2026* · pasted text supplied by the user · reviewed 2 December 2026 | Editorial reference | Coordinated opening, progressive demonstration, delivered payoff, relevant viewer action and comparison of hook variants | [Creative direction](CREATIVE-DIRECTION.md#opening-progression-and-payoff) and [performance review](QUALITY-ASSURANCE.md#published-performance) |
| User-provided scene audit and seven screenshots | Starting benchmark and critique | Open with consequence, enlarge source art, demonstrate examples, resolve with the subject art and takeaway | Creative direction for the book explainer; screenshots stay reference material |
| RemoCN craft library | Production technique research | Compare animation mechanics and known anti-patterns | Technique selection only. [Official craft docs](https://remocn.dev/docs/craft.md) |

Add approved external reference videos here as approval occurs, with specific timecodes and techniques. Keep project-specific references and asset decisions in that project’s packet.
