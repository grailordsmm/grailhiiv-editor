import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const fontFamily = '"Geist Sans"';

export const geistStyle = {
  fontFamily,
  "--font-geist-sans": fontFamily,
} as const;

void loadFont({
  family: "Geist Sans",
  url: staticFile("fonts/Geist-Variable.woff2"),
  weight: "100 900",
});
