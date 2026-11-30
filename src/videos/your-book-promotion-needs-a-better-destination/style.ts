import type { CSSProperties } from "react";
import { Easing, interpolate } from "remotion";
import { canvasCenterX } from "./timing";

export const colors = {
  canvas: "#0C1517",
  panel: "#162428",
  edge: "#476265",
  ink: "#EFF7F5",
  muted: "#A9BCBA",
  amber: "#F4BB6B",
  sea: "#78BEB3",
} as const;

export const place = (left: number, top: number): CSSProperties => ({
  position: "absolute", left, top,
});

export const centered = (top: number, width: number): CSSProperties => ({
  ...place(canvasCenterX - width / 2, top), width,
});

export const easeOut = Easing.bezier(0.2, 0.66, 0.2, 1);
export const easeInOut = Easing.bezier(0.5, 0, 0.3, 1);

export const motion = (
  frame: number,
  start: number,
  end: number,
  from = 0,
  to = 1,
  easing = easeOut,
) => interpolate(frame, [start, end], [from, to], {
  extrapolateLeft: "clamp", extrapolateRight: "clamp", easing,
});
