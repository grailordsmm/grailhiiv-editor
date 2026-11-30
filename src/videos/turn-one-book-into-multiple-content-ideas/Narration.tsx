import { useMemo } from "react";
import { Audio, staticFile, useVideoConfig } from "remotion";
import { CaptionSubtitle } from "@/components/remocn/caption-subtitle";
import { fontFamily } from "@/lib/video-font";
import { videoTheme as c } from "./palette";
import { sceneFrames, sceneStart, type SceneId } from "./timeline";
import measuredWords from "./speech-captions.json";

const speech = "turn-one-book-into-multiple-content-ideas/speech.wav";

export const Narration = ({scene}: {scene?: SceneId}) => (
  <Audio name="Supplied narration" src={staticFile(speech)} volume={0.81}
    trimBefore={scene ? sceneStart[scene] : undefined}
    trimAfter={scene ? sceneStart[scene] + sceneFrames[scene] : undefined} />
);

export const NarrationCaptions = ({scene}: {scene?: SceneId}) => {
  const {fps} = useVideoConfig();
  const captions = useMemo(() => {
    if (!scene) return measuredWords;
    const fromMs = sceneStart[scene] * 1000 / fps;
    const toMs = fromMs + sceneFrames[scene] * 1000 / fps;
    return measuredWords.filter(word => word.startMs >= fromMs && word.startMs < toMs)
      .map(word => ({...word, startMs: word.startMs - fromMs, endMs: word.endMs - fromMs}));
  }, [scene, fps]);
  return (
    <CaptionSubtitle name="English narration captions" captions={captions}
      combineTokensWithinMilliseconds={10000} holdMs={180} fontSize={43} fontWeight={650}
      color={c.text} boxColor={c.canvas} boxOpacity={0.98}
      style={{position: "absolute", top: 1128, left: 90, right: 90, height: 103,
        display: "grid", alignItems: "center", fontFamily}} />
  );
};
