import type { ProfileFields, ProfilePlatform } from "./model";

const nasaMedia = [
  { title: "Apollo 17 · Blue Marble", image: "social-profile-examples/blue-marble.jpg", url: "https://www.nasa.gov/image-article/apollo-17-blue-marble/" },
  { title: "Apollo 8 · Earthrise", image: "social-profile-examples/earthrise.jpg", url: "https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/" },
  { title: "Webb · Pillars of Creation", image: "social-profile-examples/pillars-of-creation.jpg", url: "https://science.nasa.gov/asset/webb/pillars-of-creation-nircam-image/" },
] as const;

const noaaMedia = [
  { title: "Coral animals", image: "social-profile-examples/coral.jpg", url: "https://oceanservice.noaa.gov/facts/coral.html" },
  { title: "Green sea turtle", image: "social-profile-examples/green-turtle.jpg", url: "https://www.fisheries.noaa.gov/species/green-turtle" },
  { title: "Seamounts", image: "social-profile-examples/seamount.jpg", url: "https://oceanexplorer.noaa.gov/facts/seamounts.html" },
] as const;

// Editorial summaries and published media illustrate the layouts. The research
// record identifies the live accounts without asserting the contents of a live feed.
const nasa: ProfileFields = {
  name: "NASA",
  description: "Space exploration, science and discovery.",
  website: "nasa.gov",
  cover: nasaMedia[2].image,
  coverPosition: "50% 41%",
  contentLabel: "From the NASA image library",
  media: nasaMedia,
};

const noaa: ProfileFields = {
  name: "NOAA",
  description: "Science and services for weather, oceans and coasts.",
  website: "noaa.gov",
  cover: noaaMedia[0].image,
  contentLabel: "From the NOAA image library",
  media: noaaMedia,
};

export const profileExamples = {
  facebook: [
    { ...nasa },
    { ...noaa },
  ],
  instagram: [
    {
      ...nasa,
      handle: "@nasa",
      metrics: [{ label: "Posts", value: "5,036" }, { label: "Followers", value: "104M" }, { label: "Following", value: "95" }],
      highlights: [
        { ...nasaMedia[0], title: "Apollo 17" },
        { ...nasaMedia[1], title: "Apollo 8" },
        { ...nasaMedia[2], title: "Webb" },
      ],
    },
    {
      ...noaa,
      handle: "@noaa",
      metrics: [{ label: "Posts", value: "1,037" }, { label: "Followers", value: "921K" }, { label: "Following", value: "54" }],
      highlights: [
        { ...noaaMedia[0], title: "Coral" },
        { ...noaaMedia[1], title: "Sea turtles" },
        { ...noaaMedia[2], title: "Seamounts" },
      ],
    },
  ],
  x: [
    { ...nasa, handle: "@NASA" },
    { ...noaa, handle: "@NOAA" },
  ],
  youtube: [
    { ...nasa, handle: "@NASA", metrics: [{ label: "subscribers", value: "15.1M" }, { label: "videos", value: "6.2K" }] },
    { ...noaa, handle: "@noaa" },
  ],
  tiktok: [
    { ...nasa, handle: "@nasa" },
    {
      name: "MBARI",
      handle: "@mbari_news",
      website: "mbari.org",
      description: "Research and technology for exploring the deep sea.",
      contentLabel: "From MBARI",
      media: [{
        title: "Stories from the deep sea",
        url: "https://annualreport.mbari.org/2023/story/inspiring-awe-and-action-by-sharing-stories-from-the-deep-sea",
      }],
    },
  ],
  bluesky: [
    {
      ...noaa,
      name: "NOAA Communications",
      handle: "@noaacomms.noaa.gov",
      description: "News and public information from NOAA Communications.",
      metrics: [{ label: "followers", value: "5,643" }, { label: "following", value: "3" }],
    },
    {
      name: "Bluesky",
      handle: "@bsky.app",
      description: "Updates from the Bluesky team.",
      website: "bsky.social",
      metrics: [{ label: "followers", value: "35.96M" }, { label: "following", value: "44" }],
      contentLabel: "Bluesky resources",
      media: [{ title: "AT Protocol", url: "https://atproto.com/" }],
    },
  ],
  linkedin: [
    { ...nasa, subtitle: "National Aeronautics and Space Administration" },
    { ...noaa, name: "NOAA: National Oceanic & Atmospheric Administration", subtitle: "U.S. Department of Commerce" },
  ],
} as const satisfies Record<ProfilePlatform, readonly [ProfileFields, ProfileFields]>;
