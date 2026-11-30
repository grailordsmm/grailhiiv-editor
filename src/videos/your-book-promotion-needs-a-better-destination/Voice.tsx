import { useMemo } from "react";
import { Audio, staticFile, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
import { CaptionSubtitle } from "@/components/remocn/caption-subtitle";
import { fontFamily } from "@/lib/video-font";
import words from "./speech-captions.json";
import { centered, colors } from "./style";
import { duration, narratorFile, offset, type SceneId } from "./timing";

// Preserve the edited phrase breaks across brief pauses inside the same line.
const captions: Caption[] = [];
let phrase = "";
let startMs = 0;
for (const word of words) {
  if (!phrase) startMs = word.startMs;
  phrase += word.text;
  if (word.pageBreakAfter) {
    captions.push({text: phrase.trim(), startMs, endMs: word.endMs, timestampMs: null,
      confidence: null, pageBreakAfter: true});
    phrase = "";
  }
}

export const Voice = ({scene}: {scene?: SceneId}) => captions.length
  ? <Audio
      name="Ink Explainer · English narration"
      src={staticFile(narratorFile)}
      trimBefore={scene === undefined ? undefined : offset(scene)}
      trimAfter={scene === undefined ? undefined : offset(scene) + duration(scene)}
    />
  : null;

export const VoiceCaptions = ({scene}: {scene?: SceneId}) => {
  const {fps} = useVideoConfig();
  const localCaptions = useMemo(() => {
    if (scene === undefined) return captions;
    const startMs = offset(scene) * 1000 / fps;
    const endMs = startMs + duration(scene) * 1000 / fps;
    return captions.filter(word => word.endMs > startMs && word.startMs < endMs)
      .map(word => ({
        ...word,
        startMs: Math.max(0, word.startMs - startMs),
        endMs: Math.min(endMs, word.endMs) - startMs,
      }));
  }, [fps, scene]);

  return <CaptionSubtitle
    name="Measured English captions"
    captions={localCaptions}
    combineTokensWithinMilliseconds={4200}
    holdMs={180}
    fontSize={54}
    fontWeight={650}
    color={colors.ink}
    box
    boxColor={colors.canvas}
    boxOpacity={1}
    style={{
      ...centered(1092, 862), fontFamily, height: 160,
      display: "grid", alignItems: "center",
    }}
  />;
};
