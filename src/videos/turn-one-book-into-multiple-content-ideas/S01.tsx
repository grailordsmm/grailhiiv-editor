import { Narration, NarrationCaptions } from "./Narration";
import { Interactive, useCurrentFrame } from "remotion";
import { Book, Cover } from "./Book";
import { Heading, Stage } from "./Editorial";
import { move } from "./motion";
import { videoTheme as c } from "./palette";

const RepeatPost = ({x, y, tilt, opacity}: {x: number; y: number; tilt: number; opacity: number}) => (
  <div style={{position: "absolute", left: x, top: y, width: 298, height: 425, rotate: tilt + "deg", opacity,
    background: c.paper, borderRadius: 18, boxShadow: "10px 18px 34px #080815AA", color: c.ink}}>
    <div style={{position: "absolute", left: 55, top: 33, width: 190, height: 279}}><Cover /></div>
    <div style={{position: "absolute", left: 20, right: 20, bottom: 24, padding: 16, textAlign: "center",
      borderRadius: 8, background: "#DCD9F4", fontSize: 25, fontWeight: 720}}>Buy the book ↗</div>
  </div>
);

export const S01Visual = () => {
  const frame = useCurrentFrame();
  const stackOut = move(frame, 148, 183);
  const swipe = move(frame, 24, 56) + move(frame, 67, 98);
  return (
    <Stage>
      {frame < 86 ? <Heading>Same post.<br /><span style={{color: c.accent}}>Same scroll.</span></Heading> :
        <Heading style={{translate: "0px " + move(frame, 86, 101, 20, 0) + "px"}}>One book.<br /><span style={{color: c.accent}}>Four better posts.</span></Heading>}
      {frame < 183 && <Interactive.Div name="Repeated purchase posts" style={{position: "absolute", inset: 0, opacity: 1 - stackOut}}>
        <RepeatPost x={117 - swipe * 25} y={535 + swipe * 11} tilt={-11} opacity={0.62} />
        <RepeatPost x={653 + swipe * 18} y={530 - swipe * 18} tilt={12} opacity={0.72} />
        <RepeatPost x={391} y={484 - 45 * Math.sin(swipe * Math.PI / 2)} tilt={-3 + 3 * swipe} opacity={1} />
        <div aria-hidden style={{position: "absolute", left: 305, top: 673, width: 497, height: 15,
          background: c.accent, rotate: "-14deg", borderRadius: 10, transformOrigin: "left center",
          scale: move(frame, 13, 30, 0, 1) + " 1", boxShadow: "0 4px 14px #5B253E55"}} />
      </Interactive.Div>}
      {frame >= 153 && <div style={{position: "absolute", inset: 0, opacity: move(frame, 153, 181)}}>
        <Book w={375} h={475} y={move(frame, 154, 229, 725, 690)} tilt={move(frame, 155, 210, -8, 0)} />
      </div>}
    </Stage>
  );
};

export const S01Preview = () => <><S01Visual /><Narration scene="S01" /><NarrationCaptions scene="S01" /></>;
