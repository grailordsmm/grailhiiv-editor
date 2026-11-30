import type { CSSProperties } from "react";
import { geistStyle } from "@/lib/video-font";
import { videoTheme } from "./palette";

export const canvasStyle: CSSProperties & { "--font-geist-sans": string } = {
  ...geistStyle,
  backgroundColor: videoTheme.canvas,
  color: videoTheme.text,
  overflow: "hidden",
};
