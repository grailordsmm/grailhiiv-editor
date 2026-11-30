import type { ReactNode } from "react";
import { AbsoluteFill, Composition, Folder, Series } from "remotion";
import { PostToProfile, PromotionStack, StalledJourney } from "./ProblemScenes";
import { ConnectedJourney, ProfileAndPageEdit, ReaderRouteRecap } from "./SolutionScenes";
import { duration, durationInFrames, videoSize, type SceneId } from "./timing";
import { Voice, VoiceCaptions } from "./Voice";

const ScenePreview = ({id, children}: {id: SceneId; children: ReactNode}) => (
  <AbsoluteFill>
    {children}
    <Voice scene={id} />
    <VoiceCaptions scene={id} />
  </AbsoluteFill>
);

const S01 = () => <ScenePreview id="S01"><PromotionStack /></ScenePreview>;
const S02 = () => <ScenePreview id="S02"><PostToProfile /></ScenePreview>;
const S03 = () => <ScenePreview id="S03"><StalledJourney /></ScenePreview>;
const S04 = () => <ScenePreview id="S04"><ConnectedJourney /></ScenePreview>;
const S05 = () => <ScenePreview id="S05"><ProfileAndPageEdit /></ScenePreview>;
const S06 = () => <ScenePreview id="S06"><ReaderRouteRecap /></ScenePreview>;

export const BetterDestinationMaster = () => (
  <AbsoluteFill>
    <Series>
      <Series.Sequence name="S01 · Where does it lead?" durationInFrames={duration("S01")}><PromotionStack /></Series.Sequence>
      <Series.Sequence name="S02 · A reader follows the post" durationInFrames={duration("S02")}><PostToProfile /></Series.Sequence>
      <Series.Sequence name="S03 · The path stalls" durationInFrames={duration("S03")}><StalledJourney /></Series.Sequence>
      <Series.Sequence name="S04 · Four steps that connect" durationInFrames={duration("S04")}><ConnectedJourney /></Series.Sequence>
      <Series.Sequence name="S05 · Make the next tap obvious" durationInFrames={duration("S05")}><ProfileAndPageEdit /></Series.Sequence>
      <Series.Sequence name="S06 · Try it as a reader" durationInFrames={duration("S06")}><ReaderRouteRecap /></Series.Sequence>
    </Series>
    <Voice />
    <VoiceCaptions />
  </AbsoluteFill>
);

export const BetterDestinationCompositions = () => (
  <Folder name="BetterDestination">
    <Composition
      id="YourBookPromotionNeedsABetterDestination"
      component={BetterDestinationMaster}
      width={videoSize.width} height={videoSize.height} fps={videoSize.fps}
      durationInFrames={durationInFrames}
    />
    <Composition id="BetterDestinationS01" component={S01} width={videoSize.width} height={videoSize.height} fps={videoSize.fps} durationInFrames={duration("S01")} />
    <Composition id="BetterDestinationS02" component={S02} width={videoSize.width} height={videoSize.height} fps={videoSize.fps} durationInFrames={duration("S02")} />
    <Composition id="BetterDestinationS03" component={S03} width={videoSize.width} height={videoSize.height} fps={videoSize.fps} durationInFrames={duration("S03")} />
    <Composition id="BetterDestinationS04" component={S04} width={videoSize.width} height={videoSize.height} fps={videoSize.fps} durationInFrames={duration("S04")} />
    <Composition id="BetterDestinationS05" component={S05} width={videoSize.width} height={videoSize.height} fps={videoSize.fps} durationInFrames={duration("S05")} />
    <Composition id="BetterDestinationS06" component={S06} width={videoSize.width} height={videoSize.height} fps={videoSize.fps} durationInFrames={duration("S06")} />
  </Folder>
);
