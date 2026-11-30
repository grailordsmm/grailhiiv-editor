import { interpolate, useCurrentFrame } from "remotion";
import timings from "./timing.json";

export const videoSize = {width: 1080, height: 1350, fps: 30};
export const canvasCenterX = videoSize.width / 2;
export const sceneIds = ["S01", "S02", "S03", "S04", "S05", "S06"] as const;
export type SceneId = (typeof sceneIds)[number];

export const duration = (id: SceneId) => timings[id].end - timings[id].start;
export const offset = (id: SceneId) => timings[id].start;
export const durationInFrames = timings.S06.end;
export const narratorFile = "your-book-promotion-needs-a-better-destination/speech.wav";

const storyboardKeys: Record<SceneId, number[]> = {
  S01: [0, 168],
  S02: [0, 100, 156],
  S03: [0, 204, 375],
  S04: [0, 66, 120, 174, 232, 300],
  S05: [0, 80, 153],
  S06: [0, 165, 183],
};

// Map the scene's editable motion beats to the accepted take's measured cues.
export const useStoryFrame = (id: SceneId) => {
  const frame = useCurrentFrame();
  return interpolate(frame, timings[id].keys, storyboardKeys[id], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
};
