import type { Caption } from "@remotion/captions";

export const fps = 30;
export const durationInFrames = 474;

export const beats = {
  hookFocus: 31,
  instagramBio: 165,
  instagramLink: 192,
  facebook: 249,
  facebookIntro: 322,
  facebookButton: 389,
  chapter: 400,
};

// Phrase boundaries from the selected narration take, in milliseconds.
const phrases: readonly (readonly [string, number, number])[] = [
  ["Can a new reader tell what you write?", 0, 2460],
  ["On Instagram, put your genre", 3220, 5140],
  ["in the bio and link", 5140, 6660],
  ["to a sample chapter.", 6660, 7820],
  ["On Facebook, repeat that promise", 8300, 10240],
  ["in the Page intro.", 10240, 11440],
  ["Then make the Page button", 11980, 13340],
  ["open the same chapter.", 13340, 14780],
];

export const captions: Caption[] = phrases.map(([text, startMs, endMs]) => ({
  text,
  startMs,
  endMs,
  timestampMs: null,
  confidence: null,
  pageBreakAfter: true,
}));
