export const sceneFrames = {S01: 230, S02: 118, S03: 355, S04: 112, S05: 280} as const;
export type SceneId = keyof typeof sceneFrames;

export const sceneStart = {
  S01: 0,
  S02: sceneFrames.S01,
  S03: sceneFrames.S01 + sceneFrames.S02,
  S04: sceneFrames.S01 + sceneFrames.S02 + sceneFrames.S03,
  S05: sceneFrames.S01 + sceneFrames.S02 + sceneFrames.S03 + sceneFrames.S04,
} as const;

export const durationInFrames = sceneStart.S05 + sceneFrames.S05;
