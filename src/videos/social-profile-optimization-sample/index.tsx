import { AbsoluteFill, Audio, Composition, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "@/components/remocn/backdrop";
import { BentoTileSurface } from "@/components/remocn/bento-build/tiles";
import { CaptionSubtitle } from "@/components/remocn/caption-subtitle";
import { LinkIconStatic } from "@/components/remocn/icon-link";
import { SocialProfileMockup } from "@/components/social-profiles/SocialProfileMockup";
import type { ProfileFields } from "@/components/social-profiles/model";
import { geistStyle } from "@/lib/video-font";
import { beats, captions, durationInFrames, fps } from "./timing";
import "./style.css";

const assets = "social-profile-optimization-sample";
const lighthouse = `${assets}/lighthouse.jpg`;
const sunset = `${assets}/sunset.jpg`;
const wave = `${assets}/wave.jpg`;

const site = "covebooks.example";
const chapter = `${site}/read`;
const genericBio = "Author. Books. Coffee.";
const genreBio = "Cozy mysteries set on the coast.";
const author = { name: "Cove Street Books", handle: "@covestreetbooks", avatar: lighthouse } satisfies ProfileFields;
const instagramProfile: ProfileFields = {
  ...author,
  metrics: [
    { label: "Posts", value: "3" },
    { label: "Followers", value: "0" },
    { label: "Following", value: "0" },
  ],
  highlights: [
    { title: "Setting", image: lighthouse },
    { title: "Research", image: wave },
    { title: "Writing", image: sunset },
  ],
  media: [
    { title: "The lighthouse", image: lighthouse },
    { title: "A storm rolls in", image: wave },
    { title: "Evening on the coast", image: sunset },
  ],
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const ChapterDestination = () => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [beats.chapter, beats.chapter + 12], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <BentoTileSurface
      as="section"
      aria-label="Sample chapter destination"
      radius={23}
      fill="#d8efe6"
      shadow="0 12px 42px #040e1370"
      style={{
        display: "flex", alignItems: "center", gap: 22, padding: "12px 21px 12px 12px", marginTop: 18,
        color: "#1b3932", opacity: reveal, transform: `translateY(${(1 - reveal) * 18}px)`,
      }}
    >
      <Img src={staticFile(lighthouse)} alt="" style={{ width: 87, height: 79, borderRadius: 15, objectFit: "cover", objectPosition: "50% 38%" }} />
      <div style={{ display: "grid", gap: 1, flex: 1 }}>
        <strong style={{ fontSize: 32, letterSpacing: "-.035em" }}>Sample chapter</strong>
        <span style={{ fontSize: 24, color: "#31554b" }}>{chapter}</span>
      </div>
      <LinkIconStatic size={33} />
    </BentoTileSurface>
  );
};

const SocialProfileOptimizationSample = () => {
  const frame = useCurrentFrame();
  const onFacebook = frame >= beats.facebook;
  const hasBio = frame >= beats.instagramBio;
  const hasLink = frame >= beats.instagramLink;
  const hasIntro = frame >= beats.facebookIntro;
  const nearButton = frame >= beats.facebookButton - 7;
  const entrance = interpolate(frame, [0, 14], [12, 0], { ...clamp, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill style={{ ...geistStyle, background: "#0b1924", color: "#f8f6ef", overflow: "hidden" }}>
      <Backdrop fill={{ type: "image", src: staticFile(sunset), position: "49% 50%" }} radius={0} padding={0} shadow="" />
      <AbsoluteFill style={{ background: "linear-gradient(170deg, #0a1727ed 0%, #102433ce 49%, #07131cf5 100%)" }} />
      <div className="social-optimization-sample" style={{ position: "absolute", left: 116, top: 62, width: 848, transform: `translateY(${entrance}px)` }}>
        <div style={{ color: onFacebook ? "#afe4d2" : "#f5c5d3", fontWeight: 540, fontSize: 28, marginBottom: 13 }}>
          {onFacebook ? "Facebook mock Page" : "Instagram mock profile"}
        </div>
        <h1 style={{ fontSize: 67, fontWeight: 685, lineHeight: 1, letterSpacing: "-.052em", margin: "0 0 40px" }}>
          {onFacebook ? "One chapter, two profiles" : "From bio to first chapter"}
        </h1>
        {onFacebook ? (
          <SocialProfileMockup
            platform="facebook"
            device="mobile"
            profile={{ ...author, cover: sunset, coverPosition: "50% 24%", intro: hasIntro ? genreBio : genericBio }}
            activeTab="About"
            actionLabel="Learn More"
            secondaryActionLabel="Message"
            focusTarget={nearButton ? "action" : "about"}
            focusFrame={nearButton ? beats.facebookButton : beats.facebookIntro}
          />
        ) : (
          <SocialProfileMockup
            platform="instagram"
            device="mobile"
            profile={{ ...instagramProfile, description: hasBio ? genreBio : genericBio, website: hasLink ? chapter : site }}
            secondaryActionLabel="Message"
            viewportHeight={906}
            focusTarget={hasLink ? "website" : "about"}
            focusFrame={hasLink ? beats.instagramLink : frame >= beats.instagramBio - 7 ? beats.instagramBio : beats.hookFocus}
          />
        )}
        {frame >= beats.chapter && <ChapterDestination />}
      </div>
      <CaptionSubtitle
        name="Narration captions"
        captions={captions}
        holdMs={180}
        fontSize={42}
        fontWeight={620}
        color="#fffcf4"
        boxColor="#0b1924"
        boxOpacity={0.92}
        style={{ ...geistStyle, position: "absolute", left: 95, top: 1168, width: 890, height: 120, display: "grid", alignItems: "center" }}
      />
      <Audio name="Ink Explainer narration" src={staticFile(`${assets}/speech.wav`)} />
    </AbsoluteFill>
  );
};

export const SocialProfileOptimizationComposition = () => null;
