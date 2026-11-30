import { Narration, NarrationCaptions } from "./Narration";
import { Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { OpeningBook } from "./Book";
import { Heading, Stage } from "./Editorial";
import { move } from "./motion";
import { videoTheme as c } from "./palette";

export const pageTurnFrame = 22;
export const PageTurn = () => (
  <Sequence name="Book hinge · page turn" from={pageTurnFrame} durationInFrames={12}>
    <Audio src={staticFile("turn-one-book-into-multiple-content-ideas/page-turn.wav")} volume={0.22} />
  </Sequence>
);

export const S02Visual = () => {
  const frame = useCurrentFrame();
  const focus = move(frame, 67, 107);
  return (
    <Stage>
      <Heading style={{opacity: 1 - focus * 0.35}}>Open the <span style={{color: c.accent}}>source.</span></Heading>
      <div style={{position: "absolute", inset: 0, transformOrigin: "69% 55%", scale: 1 + focus * 0.1}}>
        <OpeningBook frame={frame} />
        <div style={{position: "absolute", left: 568, top: 685, width: 304, height: 11, background: c.accent,
          opacity: 0.72, borderRadius: 5, transformOrigin: "left", scale: move(frame, 63, 88) + " 1"}} />
      </div>
    </Stage>
  );
};

export const S02Preview = () => <><S02Visual /><PageTurn /><Narration scene="S02" /><NarrationCaptions scene="S02" /></>;
