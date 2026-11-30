import { geistStyle } from "@/lib/video-font";
import { durationInFrames, sceneFrames } from "@/videos/turn-one-book-into-multiple-content-ideas/timeline";
import { BookContentIdeas } from "@/videos/turn-one-book-into-multiple-content-ideas/BookContentIdeas";
import { S05Preview } from "@/videos/turn-one-book-into-multiple-content-ideas/S05";
import { S04Preview } from "@/videos/turn-one-book-into-multiple-content-ideas/S04";
import { S03Preview } from "@/videos/turn-one-book-into-multiple-content-ideas/S03";
import { S02Preview } from "@/videos/turn-one-book-into-multiple-content-ideas/S02";
import { AbsoluteFill, Composition } from "remotion";
import { SoftBlurIn } from "@/components/remocn/soft-blur-in";
import { S01Preview } from "@/videos/turn-one-book-into-multiple-content-ideas/S01";
import { BetterDestinationCompositions } from "@/videos/your-book-promotion-needs-a-better-destination";
import { SocialProfileCompositions } from "@/components/social-profiles/ProfilePreviews";
import { SocialProfileOptimizationComposition } from "@/videos/social-profile-optimization-sample";

const SetupCheck = () => (
  <AbsoluteFill
    style={{
      alignItems: "center",
      backgroundColor: "#F7F2E9",
      ...geistStyle,
      justifyContent: "center",
    }}
  >
    <SoftBlurIn text="Remocn is ready" color="#242322" fontSize={80} />
  </AbsoluteFill>
);

export const Root = () => (
  <>
    <BetterDestinationCompositions />
    <SocialProfileCompositions />
    <SocialProfileOptimizationComposition />
  </>
);
