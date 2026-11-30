import { fontFamily } from "@/lib/video-font";
import { Narration, NarrationCaptions } from "./Narration";
import { Interactive, useCurrentFrame } from "remotion";
import { Book } from "./Book";
import { Heading, Stage } from "./Editorial";
import { ExampleArt, examples } from "./Examples";
import { move } from "./motion";
import { videoTheme as c } from "./palette";

export const S04Visual = () => {
  const frame = useCurrentFrame();
  return (
    <Stage>
      <Heading style={{fontSize: 89}}>Four ways into<br /><span style={{color: c.accent}}>the same book.</span></Heading>
      <Book x={540} y={757} w={180} h={244} tilt={move(frame, 0, 44, -8, 0)} />
      {examples.map(({post, color}, index) => {
        const x = index % 2 === 0 ? 99 : 675;
        const y = index < 2 ? 415 : 731;
        const open = move(frame, 7 + index * 13, 36 + index * 12);
        return <Interactive.Div key={post} name={post} style={{position: "absolute", left: x, top: y, width: 306, height: 292,
          background: color, color: c.ink, boxShadow: "8px 17px 23px #08081575", borderRadius: 8, overflow: "hidden",
          translate: (540 - (x + 153)) * (1-open) + "px " + (724 - (y + 146)) * (1-open) + "px",
          opacity: open, scale: 0.45 + open * 0.55}}>
          <div style={{height: index === 3 ? "100%" : index === 1 ? 202 : 165, overflow: "hidden"}}>
            <ExampleArt index={index} />
          </div>
          <div style={{padding: index === 1 ? "10px 19px" : "17px 19px", font: (index === 1 ? "31px/.98 " : "37px/.98 ") + fontFamily, letterSpacing: "-.035em",
            ...(index === 3 ? {position: "absolute", inset: "auto 0 0", color: c.text, paddingTop: 42,
              background: "linear-gradient(transparent, #18182D 61%)"} : {})}}>
            {post}
          </div>
        </Interactive.Div>;
      })}
    </Stage>
  );
};

export const S04Preview = () => <><S04Visual /><Narration scene="S04" /><NarrationCaptions scene="S04" /></>;
