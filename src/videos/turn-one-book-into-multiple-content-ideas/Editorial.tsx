import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Interactive } from "remotion";
import { canvasStyle } from "./style";
import { videoTheme as c } from "./palette";

export const Stage = ({children, light = false}: {children: ReactNode; light?: boolean}) => (
  <AbsoluteFill style={{...canvasStyle, color: light ? c.ink : c.text,
    background: light ? "radial-gradient(ellipse at 42% 38%, #FFF7E9, #E4D4BF 88%)"
      : "radial-gradient(ellipse at 65% 58%, #303152 0%, #191A2C 53%, #13131F 94%)"}}>
    {children}
  </AbsoluteFill>
);

export const Heading = ({children, style}: {children: ReactNode; style?: CSSProperties}) => (
  <Interactive.Div name="Scene headline" style={{position: "absolute", left: 90, right: 82, top: 157,
    fontSize: 91, fontWeight: 680, lineHeight: 1.01, letterSpacing: "-.065em", ...style}}>
    {children}
  </Interactive.Div>
);
