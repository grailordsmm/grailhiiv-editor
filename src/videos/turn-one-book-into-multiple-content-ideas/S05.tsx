import { Narration, NarrationCaptions } from "./Narration";
import { Interactive, Sequence, useCurrentFrame } from "remotion";
import { Book, Coast } from "./Book";
import { Heading, Stage } from "./Editorial";
import { ExampleArt } from "./Examples";
import { move } from "./motion";
import { videoTheme as c } from "./palette";

const StartingPoint = () => {
  const frame = useCurrentFrame();
  const focus = move(frame, 22, 62);
  return (
    <Stage>
      <Heading>Pick <span style={{color: c.accent}}>one page.</span></Heading>
      <div style={{position: "absolute", inset: 0, transformOrigin: "68% 54%",
        scale: 1 + move(frame, 3, 67, 0, 0.085)}}>
        <Book x={730} y={721} w={405} h={475} open={1} />
        <div style={{position: "absolute", left: 547, top: 507, width: 342, height: 426, borderRadius: 8,
          outline: "5px solid " + c.accent, opacity: focus * 0.95, scale: 1.05 - focus * 0.05}} />
      </div>
    </Stage>
  );
};

const MakeThePost = () => {
  const frame = useCurrentFrame();
  return (
    <Stage light>
      <Heading>Make <span style={{color: "#8B493F"}}>one post.</span></Heading>
      <Interactive.Div name="Finished passage post" style={{position: "absolute", left: 233, top: 379, width: 614, height: 620,
        background: c.paper, border: "14px solid #FCF4E5", boxSizing: "border-box", overflow: "hidden",
        boxShadow: "18px 25px 37px #4B36434C", rotate: move(frame, 0, 31, -4, 0) + "deg",
        translate: "0px " + move(frame, 0, 35, 14, 0) + "px"}}>
        <div style={{height: "53%"}}><Coast /></div>
        <div style={{height: "35%"}}><ExampleArt index={1} quoteSize={43} /></div>
        <div style={{textAlign: "center", paddingTop: 12, fontSize: 25, fontWeight: 650, letterSpacing: ".06em"}}>FROM THE LANTERN COAST</div>
      </Interactive.Div>
    </Stage>
  );
};

const ClosingTakeaway = () => {
  const frame = useCurrentFrame();
  const settle = move(frame, 0, 102);
  return (
    <Stage>
      <Heading style={{fontSize: 106, top: 150}}>Same book.<br /><span style={{color: c.accent}}>New ways<br />to share it.</span></Heading>
      <div style={{position: "absolute", left: 103, top: 557, width: 863, height: 480, overflow: "hidden", borderRadius: 12}}>
        <div style={{position: "absolute", inset: 0, scale: 1.08 - settle * 0.08}}><Coast beam={move(frame, 30, 111)} /></div>
        <div style={{position: "absolute", inset: 0, background: "linear-gradient(transparent 70%,#13131F88)"}} />
      </div>
    </Stage>
  );
};

export const S05Visual = () => <>
  <Sequence name="Choose a page" from={0} durationInFrames={78}><StartingPoint /></Sequence>
  <Sequence name="Make one post" from={78} durationInFrames={56}><MakeThePost /></Sequence>
  <Sequence name="Takeaway and lighthouse" from={134} durationInFrames={146}><ClosingTakeaway /></Sequence>
</>;

export const S05Preview = () => <><S05Visual /><Narration scene="S05" /><NarrationCaptions scene="S05" /></>;
