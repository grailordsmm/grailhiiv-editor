import { Easing, interpolate } from "remotion";

export const move = (frame: number, start: number, end: number, from = 0, to = 1) =>
  interpolate(frame, [start, end], [from, to], {
    easing: Easing.bezier(0.22, 0.72, 0.23, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
