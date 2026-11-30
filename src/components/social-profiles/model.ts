export const platforms = [
  "facebook",
  "instagram",
  "x",
  "youtube",
  "tiktok",
  "bluesky",
  "linkedin",
] as const;

export type ProfilePlatform = (typeof platforms)[number];
export type ProfileDevice = "desktop" | "mobile";

export type ProfileMedia = {
  readonly title: string;
  readonly image?: string;
  readonly url?: string;
  readonly description?: string;
  readonly meta?: string;
  readonly duration?: string;
};

export type ProfileFields = {
  readonly name: string;
  readonly handle?: string;
  readonly subtitle?: string;
  readonly description?: string;
  readonly intro?: string;
  readonly website?: string;
  readonly avatar?: string;
  readonly cover?: string;
  readonly coverPosition?: string;
  readonly metrics?: readonly { label: string; value: string }[];
  readonly highlights?: readonly ProfileMedia[];
  readonly contentLabel?: string;
  readonly media?: readonly ProfileMedia[];
};

type ProfileLayout = {
  label: string;
  kind: "page" | "gallery" | "feed" | "channel";
  accent: string;
  tint: string;
  tabs: readonly string[];
  action?: string;
  more?: boolean;
};

export const profileLayouts = {
  facebook: { label: "Facebook", kind: "page", accent: "#225545", tint: "#deeee6", tabs: ["Posts", "About", "Videos", "Photos"], action: "Follow", more: true },
  instagram: { label: "Instagram", kind: "gallery", accent: "#803844", tint: "#f9e4e7", tabs: ["Posts", "Reels", "Tagged"], action: "Follow", more: true },
  x: { label: "X", kind: "feed", accent: "#3b485b", tint: "#e6ecf2", tabs: ["Posts", "Replies", "Media"], action: "Follow" },
  youtube: { label: "YouTube", kind: "channel", accent: "#9b3b2b", tint: "#fae6dc", tabs: ["Home", "Videos", "Shorts", "Playlists"], action: "Subscribe" },
  tiktok: { label: "TikTok", kind: "gallery", accent: "#74452a", tint: "#f5e9d8", tabs: ["Videos"], action: "Follow", more: true },
  bluesky: { label: "Bluesky", kind: "feed", accent: "#344c79", tint: "#e4ebfa", tabs: ["Posts", "Media", "Videos"], action: "Follow", more: true },
  linkedin: { label: "LinkedIn", kind: "page", accent: "#315b58", tint: "#e2efed", tabs: ["Home", "About", "Posts", "Jobs", "People"], action: "Follow", more: true },
} as const satisfies Record<ProfilePlatform, ProfileLayout>;

export const getProfileLayout = (platform: ProfilePlatform): ProfileLayout => profileLayouts[platform];
