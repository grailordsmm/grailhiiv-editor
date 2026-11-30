import { Interactive } from "remotion";
import { fontFamily } from "@/lib/video-font";
import { move } from "./motion";
import { videoTheme as c } from "./palette";

export const Coast = ({beam = 0}: {beam?: number}) => (
  <svg viewBox="0 0 360 230" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
    <rect width="360" height="230" fill="#464872" />
    <circle cx="241" cy="85" r="46" fill="#F49B82" />
    <path d="M0 122 Q69 81 130 110 T250 140 Q313 108 360 132V230H0Z" fill="#747CB2" />
    <path d="M0 156 Q59 125 112 135 Q155 145 204 178 Q243 158 360 161V230H0Z" fill="#A4AFE6" />
    <path d="M0 135 88 120 142 147 112 165 150 206 118 230H0Z" fill="#22243D" />
    <path d="M62 127 68 84H83L89 124Z" fill="#26243A" />
    <path d="M63 84H87L75 71Z" fill="#26243A" />
    <path d="M74 91h5v10h-5z" fill="#F8E2AD" />
    <path d={`M85 92 L${191 + 118 * beam} ${76 - 27 * beam} L${191 + 118 * beam} ${119 + 17 * beam}Z`} fill="#F8E2AD" opacity={0.25 + 0.15 * beam} />
    <path d="M153 192q24-8 57-3t75-1m-79 22q21-6 42 0t56 0m-22-55q27-6 58 0" fill="none" stroke="#DEE1FA" strokeWidth="2" opacity=".65" />
  </svg>
);

export const Cover = () => (
  <div style={{position: "absolute", inset: 0, containerType: "inline-size", overflow: "hidden",
    background: "linear-gradient(105deg,#202039,#34385D 42%,#303251)", border: "2px solid #77799D",
    borderRadius: "7px 13px 13px 7px", boxShadow: "inset 13px 0 0 #252640, inset 16px 0 0 #575980"}}>
    <div style={{position: "absolute", inset: "10% 9% 9% 12%", border: "1px solid #9DA2CC"}}>
      <div style={{position: "absolute", top: "9%", width: "100%", textAlign: "center", color: c.text,
        fontFamily, fontSize: "12.5cqw", fontWeight: 660, lineHeight: 0.94, letterSpacing: "-.04em"}}>The Lantern<br />Coast</div>
      <div style={{position: "absolute", left: "7%", right: "7%", top: "44%", bottom: "10%", overflow: "hidden"}}><Coast /></div>
    </div>
  </div>
);

const Leaf = ({verso = false}: {verso?: boolean}) => (
  <div style={{position: "absolute", inset: 0, borderRadius: verso ? "12px 2px 3px 11px" : "2px 13px 11px 2px",
    boxShadow: "0 8px 0 #B8A78F, 0 13px 0 #7C7294, 0 18px 0 #383653",
    padding: "9%", boxSizing: "border-box", color: c.ink, overflow: "hidden",
    background: verso ? "linear-gradient(90deg,#F5EBD7 86%,#D7C3AC)" : "linear-gradient(90deg,#CDBAA5,#F5EBD7 12%)"}}>
    <div style={{fontSize: 24, fontWeight: 700, letterSpacing: ".08em", marginBottom: 14}}>{verso ? "CHAPTER 03" : "THE LANTERN COAST"}</div>
    <div style={{fontFamily, fontSize: 37, fontWeight: 620, lineHeight: 1.11, marginBottom: 18}}>{verso ? "The last light" : "The fog arrived before the tide."}</div>
    {verso ? <div style={{height: "48%", overflow: "hidden", borderRadius: 2}}><Coast /></div> :
      <div aria-hidden style={{display: "grid", gap: 13}}>
        {[96, 83, 98, 78, 89, 54].map(width => (
          <div key={width} style={{height: 2, width: width + "%", background: "#A29A93"}} />
        ))}
      </div>}
  </div>
);

export const Book = ({open = 0, x = 540, y = 670, w = 370, h = 475, tilt = 0}: {
  open?: number; x?: number; y?: number; w?: number; h?: number; tilt?: number;
}) => (
  <Interactive.Div name="The Lantern Coast book" style={{position: "absolute", width: w, height: h,
    left: x - w / 2, top: y - h / 2, rotate: tilt + "deg", perspective: 1700,
    perspectiveOrigin: "left center", filter: "drop-shadow(12px 23px 19px #0C0D1B88)"}}>
    <div style={{position: "absolute", inset: 0, borderRadius: 10, boxShadow: "8px 12px 0 #CEBFA8, 11px 18px 0 #454565"}} />
    {open > 0 && <Leaf />}
    <div style={{position: "absolute", inset: 0, transform: "rotateY(" + (-180 * open) + "deg)",
      transformStyle: "preserve-3d", transformOrigin: "left center"}}>
      <div style={{position: "absolute", inset: 0, backfaceVisibility: "hidden"}}><Cover /></div>
      <div style={{position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)"}}><Leaf verso /></div>
    </div>
  </Interactive.Div>
);

export const OpeningBook = ({frame}: {frame: number}) => (
  <Book open={move(frame, 18, 55)} x={move(frame, 2, 55, 540, 730)}
    y={move(frame, 2, 55, 690, 732)} w={move(frame, 2, 55, 375, 405)}
    h={move(frame, 2, 55, 475, 504)} />
);
