import { AbsoluteFill, Series, Sequence } from "remotion";
import { Narration, NarrationCaptions } from "./Narration";
import { S01Visual } from "./S01";
import { PageTurn, S02Visual } from "./S02";
import { S03Visual } from "./S03";
import { S04Visual } from "./S04";
import { S05Visual } from "./S05";
import { sceneFrames, sceneStart } from "./timeline";

export const BookContentIdeas = () => (
  <AbsoluteFill>
    <Series>
      <Series.Sequence name="S01 · Break the repeat" durationInFrames={sceneFrames.S01}><S01Visual /></Series.Sequence>
      <Series.Sequence name="S02 · Open the source" durationInFrames={sceneFrames.S02}><S02Visual /></Series.Sequence>
      <Series.Sequence name="S03 · Demonstrate four ideas" durationInFrames={sceneFrames.S03}><S03Visual /></Series.Sequence>
      <Series.Sequence name="S04 · Publish four ways in" durationInFrames={sceneFrames.S04}><S04Visual /></Series.Sequence>
      <Series.Sequence name="S05 · Put one page to work" durationInFrames={sceneFrames.S05}><S05Visual /></Series.Sequence>
    </Series>
    <Narration />
    <Sequence name="Book-open sound" from={sceneStart.S02} durationInFrames={sceneFrames.S02}><PageTurn /></Sequence>
    <NarrationCaptions />
  </AbsoluteFill>
);
