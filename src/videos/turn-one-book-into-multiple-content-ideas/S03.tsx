import { fontFamily } from "@/lib/video-font";
import { Narration, NarrationCaptions } from "./Narration";
import { Interactive, Sequence, useCurrentFrame } from "remotion";
import { Coast } from "./Book";
import { Heading, Stage } from "./Editorial";
import { examples, MapArt, Portrait } from "./Examples";
import { move } from "./motion";
import { videoTheme as c } from "./palette";

const ExampleStage = ({index, children}: {index: number; children: React.ReactNode}) => (
  <Stage light>
    <Heading style={{fontSize: 79, top: 182}}>{examples[index].label}</Heading>
    {children}
  </Stage>
);

const Character = () => {
  const frame = useCurrentFrame();
  return <ExampleStage index={0}>
    <Interactive.Div name="Mara field portrait" style={{position: "absolute", left: 86, top: 363, width: 433, height: 657,
      border: "14px solid #FFF4DF", boxSizing: "border-box", rotate: move(frame, 0, 28, -7, -2) + "deg",
      translate: move(frame, 0, 28, -92, 0) + "px 0px", boxShadow: "14px 24px 34px #4B36433D"}}>
      <Portrait />
    </Interactive.Div>
    <Interactive.Div name="Character development notes" style={{position: "absolute", left: 551, width: 432, top: 438,
      translate: "0px " + move(frame, 12, 39, 37, 0) + "px", opacity: move(frame, 12, 35)}}>
      <div style={{fontFamily, fontSize: 83, fontWeight: 660, letterSpacing: "-.05em"}}>Mara</div>
      <div style={{fontSize: 30, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".08em", margin: "12px 0 30px"}}>Lighthouse keeper</div>
      <div style={{borderTop: "2px solid #A4594B", paddingTop: 24, font: "38px/1.18 " + fontFamily}}>Inspired by keepers who stayed through coastal storms.</div>
    </Interactive.Div>
  </ExampleStage>;
};

const Passage = () => {
  const frame = useCurrentFrame();
  const mark = {background: "linear-gradient(to right, #F1A891 0 " + move(frame, 9, 29, 0, 100) + "%, transparent 0)"};
  return <ExampleStage index={1}>
    <Interactive.Div name="Marked-up manuscript" style={{position: "absolute", left: 139, right: 124, top: 364, height: 659,
      background: "#FFF5DF", padding: "66px 54px", boxSizing: "border-box", rotate: "-2deg",
      boxShadow: "7px 10px 0 #D1BEA8, 22px 26px 32px #4B36433D", scale: move(frame, 0, 26, 0.96, 1)}}>
      <div style={{fontSize: 28, letterSpacing: ".10em", fontWeight: 650, borderBottom: "1px solid #B2A38C", paddingBottom: 20}}>CHAPTER THREE</div>
      <div style={{marginTop: 59, font: "italic 650 69px/1.09 " + fontFamily, letterSpacing: "-.06em"}}>
        <span style={mark}>The fog arrived</span><br /><span style={mark}>before the tide.</span>
      </div>
      <div style={{marginTop: 41, font: "34px/1.25 " + fontFamily}}>Mara lit the lamp before the first boat called.</div>
    </Interactive.Div>
  </ExampleStage>;
};

const Research = () => {
  const frame = useCurrentFrame();
  return <ExampleStage index={2}>
    <Interactive.Div name="Coastal chart and route" style={{position: "absolute", left: 86, right: 86, top: 358, height: 543,
      rotate: "-1.5deg", border: "10px solid #F6EDDB", boxShadow: "11px 16px 29px #4B36433D"}}>
      <MapArt progress={move(frame, 5, 43)} />
    </Interactive.Div>
    <Interactive.Div name="Research annotation" style={{position: "absolute", top: 830, left: 350, right: 106, padding: "21px 27px",
      background: "#F8EDDB", borderLeft: "6px solid #A4594B", color: c.ink, font: "37px/1.13 " + fontFamily,
      boxShadow: "6px 11px 23px #4B364344", opacity: move(frame, 22, 41), translate: move(frame, 22, 41, 29, 0) + "px 0px"}}>
      A lighthouse’s flash pattern tells sailors which light they’re seeing.
    </Interactive.Div>
  </ExampleStage>;
};

const Question = () => {
  const frame = useCurrentFrame();
  return <ExampleStage index={3}>
    <div style={{position: "absolute", left: 90, right: 90, top: 350, height: 477, borderRadius: 13, overflow: "hidden"}}>
      <div style={{position: "absolute", inset: 0, scale: move(frame, 0, 115, 1, 1.12)}}><Coast /></div>
      <div style={{position: "absolute", inset: 0, background: "linear-gradient(transparent, #17172B 96%)"}} />
      <Interactive.Div name="Reader discussion question" style={{position: "absolute", left: 40, right: 42, bottom: 38,
        color: c.text, font:  "650 65px/1.02 " + fontFamily, letterSpacing: "-.04em"}}>
        When does duty become a trap?
      </Interactive.Div>
    </div>
    <Interactive.Div name="Example reader reply" style={{position: "absolute", left: 176, right: 89, top: 859,
      borderLeft: "5px solid #AE584F", padding: "14px 20px", fontSize: 34, fontWeight: 550,
      opacity: move(frame, 27, 48), translate: "0px " + move(frame, 27, 48, 24, 0) + "px"}}>
      “When staying costs more than leaving.”
    </Interactive.Div>
  </ExampleStage>;
};

export const S03Visual = () => <>
  <Sequence name="Character development notes" from={0} durationInFrames={81}><Character /></Sequence>
  <Sequence name="Highlighted book passage" from={81} durationInFrames={73}><Passage /></Sequence>
  <Sequence name="Annotated chapter research" from={154} durationInFrames={84}><Research /></Sequence>
  <Sequence name="Reader discussion prompt" from={238} durationInFrames={117}><Question /></Sequence>
</>;

export const S03Preview = () => <><S03Visual /><Narration scene="S03" /><NarrationCaptions scene="S03" /></>;
