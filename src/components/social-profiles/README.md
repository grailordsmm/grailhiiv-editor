# Social profile mockups

Open **SocialProfiles → Desktop** or **SocialProfiles → Mobile** in Remotion Studio. Each platform has a four-second preview. Use **Example** under **Default Props** in the inspector to swap the account and **Focus Frame** to set the timing of the highlighted control. The presets use 1920 × 1080 for desktop and 1080 × 1920 for mobile at 30 fps.

Use `SocialProfileMockup` inside a scene with space for the card. For example:

```tsx
<SocialProfileMockup
  platform="instagram"
  device="mobile"
  profile={{
    name: "NASA",
    handle: "@nasa",
    website: "nasa.gov",
  }}
  focusTarget="website"
  focusFrame={38}
/>
```

Account identity, subtitle, bio, website, cover, avatar, metrics, highlights and media are independent props. Use a relative path in `public/` for local images. Supply `sections` and `activeTab` for the viewer's tab set and current selection. Use `actionLabel`, `secondaryActionLabel` and `showMore` for controls present in the account view. Set `actionLabel` to `null` to hide the primary control. Supply the content for the selected tab through `profile` when animating a change of view. `viewportHeight` can bound the mockup to a first screen with the mobile navigation visible. The preview selector swaps the entire account. Episode text and art remain editable through the component's props in Remotion source.

## RemoCN building blocks

| Area | Registry component |
| --- | --- |
| Preview framing and profile covers | [Backdrop](https://remocn.dev/docs/layout/backdrop.md) supplies the gradient and image fills. The local copy accepts the cover crop position. |
| Desktop navigation and profile columns | [Resizable](https://remocn.dev/docs/ui/components/resizable.md) places the desktop rail beside the profile and creates the two content columns on Facebook and LinkedIn. |
| Profile shell, About cards, media grids and posts | [Bento Build](https://remocn.dev/docs/product-scenes/bento-build.md) supplies the tile surface and packing logic for the editable content. |
| Profile actions, search and navigation | [Button](https://remocn.dev/docs/ui/components/button.md), [Input](https://remocn.dev/docs/ui/components/input.md), [Tabs](https://remocn.dev/docs/ui/components/tabs.md) and the [RemoCN icon library](https://remocn.dev/docs/icons/gallery.md) supply the controls. The embedded Tabs row fits the available width. |

The profile component supplies the platform-specific content order, verified account fields, image proportions and styling. For reference, [Grid Montage](https://remocn.dev/docs/media/grid-montage.md) is a timed montage, and [X Follow Card](https://remocn.dev/docs/social/x-follow-card.md) stages a fixed follow sequence. The mockups use the embedded grid and a separate timeable focus so each scene can emphasize the field it teaches.

## Layout and account sources

The seven supplied December 2 reference boards set the layout and order of desktop and mobile regions. The previews use an original visual style with editorial descriptions and public artwork from the organizations. The Instagram Highlights row demonstrates placement using that artwork. Instagram counters were read from the public profiles, YouTube counters from the NASA channel, and Bluesky counters from the public `app.bsky.actor.getProfile` endpoint on December 2, 2026. Episode-specific account fields and viewer controls can be updated from a fresh reference.

| Platform | Desktop | Mobile | Examples and reference sources |
| --- | --- | --- | --- |
| Facebook Page | Cover and left-overlapping avatar above tabs. Intro sits beside posts. | Centered avatar and identity. The Posts view starts with the feed. | [Meta's Page guide](https://business-auth.facebook.com/business/learn/lessons/how-create-facebook-business-page), [NASA](https://www.nasa.gov/social-media/), [NOAA](https://www.noaa.gov/stay-connected) |
| Instagram | Avatar beside profile details and actions. Highlights and tabs sit above a three-column grid. | Avatar beside counts, then bio, actions, Highlights, tabs and the grid. | [Meta's profile-grid example](https://about.fb.com/ja/news/2022/06/grid_pinning_on_profile/), [NASA](https://www.instagram.com/nasa/), [NOAA](https://www.instagram.com/noaa/) |
| X | Navigation rail, cover and overlapping avatar, profile details, tabs and feed. | Overlapping avatar beside Follow, followed by identity, details, tabs and posts. | [X profile guide](https://help.x.com/en/managing-your-account/how-to-customize-your-profile), [NASA](https://www.nasa.gov/social-media/), [NOAA](https://www.noaa.gov/stay-connected) |
| YouTube | Banner above channel identity. The featured thumbnail and text sit side by side. | Banner, compact identity, actions and tabs above a full-width thumbnail. | [Channel profile](https://support.google.com/youtube/answer/2657964), [channel layout](https://support.google.com/youtube/answer/3219384), [NASA](https://www.youtube.com/@NASA), [NOAA](https://www.youtube.com/@noaa) |
| TikTok | Avatar beside identity and actions, with tab navigation above three portrait tiles per row. | Centered avatar and identity above actions, bio and the portrait grid. | [NASA's directory](https://www.nasa.gov/social-media/), [MBARI](https://www.tiktok.com/@mbari_news) |
| Bluesky | Navigation rail, banner, overlapping avatar and feed with wide media. | Follow sits under the bio and counts, with tabs and posts below. | [Bluesky](https://bsky.app/profile/bsky.app), [NOAA Communications](https://bsky.app/profile/noaacomms.noaa.gov) |
| LinkedIn Page | Horizontal navigation, cover and overlapping avatar. About and Posts sit side by side. | Left-overlapping avatar, identity and tabs. About stacks above Posts. | [LinkedIn Page controls](https://www.linkedin.com/help/linkedin/answer/a554214), [how to follow a Page](https://www.linkedin.com/help/linkedin/answer/a548013), [NASA](https://www.linkedin.com/company/nasa), [NOAA](https://www.linkedin.com/company/noaa) |

## Sample images

| Local file | Source and credit |
| --- | --- |
| blue-marble.jpg | [Apollo 17: Blue Marble](https://www.nasa.gov/image-article/apollo-17-blue-marble/), NASA |
| earthrise.jpg | [Apollo 8’s Iconic Earthrise](https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/), NASA/Bill Anders |
| pillars-of-creation.jpg | [Pillars of Creation (NIRCam Image)](https://science.nasa.gov/asset/webb/pillars-of-creation-nircam-image/), NASA, ESA, CSA, STScI. Image processing by Joseph DePasquale, Anton Koekemoer and Alyssa Pagan, STScI. |
| coral.jpg | [What is a coral?](https://oceanservice.noaa.gov/facts/coral.html), NOAA National Ocean Service |
| green-turtle.jpg | [Green Turtle](https://www.fisheries.noaa.gov/species/green-turtle), NOAA Fisheries |
| seamount.jpg | [What is a seamount?](https://oceanexplorer.noaa.gov/facts/seamounts.html), NOAA Ocean Exploration |

[NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/) · [NOAA use and credit guidance](https://oceanservice.noaa.gov/about/faq.html)
