import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Interactive } from "remotion";
import { geistStyle } from "@/lib/video-font";
import { colors, place } from "./style";

export const BOOK_AUTHOR = "Mira Fenwick";

export const Stage = ({children}: {children: ReactNode}) => (
  <AbsoluteFill style={{
    ...geistStyle,
    background: [
      "radial-gradient(ellipse 111% 38% at 49% 114%, transparent 81%, #78beb331 81.2%, transparent 81.9%, transparent 88%, #78beb325 88.2%, transparent 88.8%)",
      "radial-gradient(ellipse 104% 45% at 50% 110%, #244240 0%, #192f30 41%, transparent 77%)",
      "radial-gradient(ellipse 95% 47% at 50% -5%, #294845 0%, #192e31 43%, transparent 88%)",
      "linear-gradient(161deg, #162729 0%, #0c1517 72%)",
    ].join(", "),
    color: colors.ink,
    overflow: "hidden",
  }}>
    {children}
  </AbsoluteFill>
);

export const Headline = ({children, style, name}: {
  children: ReactNode;
  style?: CSSProperties;
  name: string;
}) => (
  <Interactive.Div name={name} style={{
    fontSize: 76,
    fontWeight: 750,
    lineHeight: 1.01,
    letterSpacing: -3.4,
    whiteSpace: "pre-line",
    ...style,
  }}>
    {children}
  </Interactive.Div>
);

export const Panel = ({style}: {style: CSSProperties}) => (
  <div style={{
    border: "2px solid #3A5052",
    boxSizing: "border-box",
    borderRadius: 38,
    background: "linear-gradient(155deg, #233638 0%, #162428 47%, #142226 100%)",
    boxShadow: "0 22px 70px #040a0b66",
    ...style,
  }} />
);

const coverWidth = 270;
const coverHeight = 356;

export const BookCover = ({x, y, size = 1, opacity = 1, rotate = 0}: {
  x: number; y: number; size?: number; opacity?: number; rotate?: number;
}) => (
  <Interactive.Div name="Ferry to Glasswick · book cover" style={{
    ...place(x - coverWidth / 2, y - coverHeight / 2),
    width: coverWidth,
    height: coverHeight,
    scale: size,
    rotate: `${rotate}deg`,
    opacity,
    borderRadius: "5px 12px 12px 5px",
    background: "#112125",
    boxShadow: "6px 2px 0 #95aca8, 11px 4px 0 #324b4c, 0 18px 31px #050b0cc9",
  }}>
    <div style={{
      position: "absolute", inset: 0, overflow: "hidden",
      border: "1px solid #78beb363", borderRadius: "5px 11px 11px 5px",
      background: "linear-gradient(165deg, #275255, #1c3c41 49%, #162e32 76%, #102125)",
    }}>
      <div style={{...place(4, 0), width: 9, height: "100%", background: "#0f242882", zIndex: 3}} />
      <div style={{...place(188, 118), width: 46, height: 46, borderRadius: 99, background: "#aacbc3", opacity: 0.77}} />
      <div style={{
        ...place(0, 152), width: 270, height: 67,
        background: "#142c31",
        clipPath: "polygon(0 46%, 11% 32%, 18% 39%, 28% 12%, 41% 54%, 52% 41%, 64% 64%, 81% 38%, 87% 48%, 100% 22%, 100% 100%, 0 100%)",
      }} />
      <div style={{
        ...place(0, 205), width: 270, height: 87,
        background: "linear-gradient(180deg,#365d5c 0%,#1c3a3e 64%,#173036)",
      }} />
      <div style={{
        ...place(49, 183), width: 173, height: 60,
        backgroundColor: colors.sea,
        clipPath: "polygon(0 64%, 17% 64%, 22% 47%, 30% 47%, 30% 25%, 39% 25%, 39% 12%, 46% 12%, 46% 0, 48% 0, 48% 12%, 58% 12%, 62% 25%, 73% 25%, 83% 64%, 100% 64%, 88% 91%, 17% 100%)",
      }} />
      <div style={{
        ...place(107, 201), width: 63, height: 10,
        background: "repeating-linear-gradient(90deg,#2e5455 0px,#2e5455 9px,transparent 9px,transparent 14px)",
      }} />
      <div style={{...place(38, 251), width: 155, height: 3, borderRadius: 3, background: "linear-gradient(90deg,transparent,#a1c9c0)"}} />
      <div style={{...place(80, 260), width: 121, height: 2, borderRadius: 2, background: "linear-gradient(90deg,transparent,#76b8ad)"}} />
      <div style={{...place(124, 273), width: 107, height: 1, borderRadius: 2, background: "linear-gradient(90deg,transparent,#76b8ad)"}} />
      <Interactive.Div name="Book title" style={{
        ...place(26, 25), letterSpacing: -1.9, lineHeight: 0.99, fontSize: 44,
        color: colors.ink, fontWeight: 750, whiteSpace: "pre-line",
      }}>
        {"Ferry to\nGlasswick"}
      </Interactive.Div>
      <Interactive.Div name="Book byline" style={{
        ...place(27, 307), fontSize: 26, fontWeight: 620, letterSpacing: -0.4,
        color: colors.ink,
      }}>
        {BOOK_AUTHOR}
      </Interactive.Div>
    </div>
  </Interactive.Div>
);

export const Avatar = ({x, y, diameter}: {x: number; y: number; diameter: number}) => (
  <div aria-hidden style={{
    ...place(x - diameter / 2, y - diameter / 2),
    width: diameter, height: diameter, borderRadius: "50%",
    background: "linear-gradient(145deg, #4F7A75, #203D41)",
    border: "2px solid #9cc5bb6b", boxSizing: "border-box", overflow: "hidden",
  }}>
    <div style={{position: "absolute", inset: "42% -4% -8% 3%", background: "#a9bcba", opacity: .6, clipPath: "polygon(0 73%, 33% 14%, 57% 64%, 76% 34%, 100% 67%, 100% 100%, 0 100%)"}} />
  </div>
);

export const Tap = ({x, y, pulse = 0, opacity = 1}: {
  x: number; y: number; pulse?: number; opacity?: number;
}) => (
  <div aria-hidden style={{...place(x, y), opacity, pointerEvents: "none"}}>
    <div style={{
      ...place(-10, -10), width: 20, height: 20, borderRadius: "50%",
      background: colors.amber, boxShadow: "0 0 0 4px #152427",
    }} />
    <div style={{
      ...place(-22, -22), width: 44, height: 44, borderRadius: "50%",
      border: `2px solid ${colors.amber}`, boxSizing: "border-box",
      scale: 1 + pulse * 1.05, opacity: 0.85 * (1 - pulse),
    }} />
  </div>
);

export const Chevron = ({color = colors.muted}: {color?: string}) => (
  <span aria-hidden style={{width: 16, height: 16, borderRight: `3px solid ${color}`, borderTop: `3px solid ${color}`, rotate: "45deg", marginRight: 8}} />
);

export const ActionRow = ({label, x, y, width, primary = false, opacity = 1}: {
  label: string;
  x: number;
  y: number;
  width: number;
  primary?: boolean;
  opacity?: number;
}) => (
  <Interactive.Div name={label} style={{
    ...place(x - width / 2, y - 47),
    width, height: 94, padding: "0 32px", boxSizing: "border-box",
    background: primary ? colors.amber : "#23373a",
    color: primary ? colors.canvas : colors.ink,
    border: primary ? "2px solid #ffd19b" : "2px solid #476265",
    borderRadius: 23, display: "flex", alignItems: "center", justifyContent: "space-between",
    fontSize: 54, lineHeight: 1, fontWeight: primary ? 730 : 625,
    letterSpacing: -1, opacity,
  }}>
    <span>{label}</span>
    <Chevron color={primary ? colors.canvas : colors.muted} />
  </Interactive.Div>
);

export const Rule = ({x, y, width, color = colors.edge, height = 3}: {
  x: number; y: number; width: number; color?: string; height?: number;
}) => (
  <div aria-hidden style={{...place(x, y), width, height, borderRadius: height, background: color}} />
);
