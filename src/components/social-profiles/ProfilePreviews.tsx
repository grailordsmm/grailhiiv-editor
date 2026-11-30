import { AbsoluteFill, Composition, Folder } from "remotion";
import { z } from "zod";
import { Backdrop } from "@/components/remocn/backdrop";
import { geistStyle } from "@/lib/video-font";
import { getProfileLayout, platforms } from "./model";
import { profileExamples } from "./examples";
import { SocialProfileMockup } from "./SocialProfileMockup";

const previewSchema = z.object({
  platform: z.enum(platforms),
  device: z.enum(["desktop", "mobile"]),
  example: z.enum(["First account", "Second account"]),
  focusFrame: z.number().int().min(0).max(119),
});

type ProfilePreviewProps = z.infer<typeof previewSchema>;

export const ProfilePreview = ({ platform, device, example, focusFrame }: ProfilePreviewProps) => {
  const layout = getProfileLayout(platform);
  const profile = profileExamples[platform][example === "First account" ? 0 : 1];
  const desktop = device === "desktop";

  return (
    <Backdrop
      padding={0}
      radius={0}
      shadow=""
      fill={{
        type: "gradient",
        value: `radial-gradient(ellipse at 23% 5%, #fffaf4 0%, ${layout.tint} 54%, #dee3e9 100%)`,
      }}
    >
      <AbsoluteFill style={{ ...geistStyle, color: "#262b32", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: desktop ? "84%" : "76%" }}>
          <SocialProfileMockup
            platform={platform}
            device={device}
            profile={profile}
            focusFrame={focusFrame}
            viewportHeight={desktop ? 968 : 1530}
            secondaryActionLabel={platform === "instagram" ? "Message" : undefined}
          />
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
};

export const SocialProfileCompositions = () => (
  <Folder name="SocialProfiles">
    <Folder name="Desktop">
      <Composition
        id="FacebookProfileDesktop"
        component={ProfilePreview}
        schema={previewSchema}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "facebook", device: "desktop", example: "First account", focusFrame: 38 }}
      />
      <Composition
        id="InstagramProfileDesktop"
        component={ProfilePreview}
        schema={previewSchema}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "instagram", device: "desktop", example: "First account", focusFrame: 38 }}
      />
      <Composition
        id="XProfileDesktop"
        component={ProfilePreview}
        schema={previewSchema}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "x", device: "desktop", example: "First account", focusFrame: 38 }}
      />
      <Composition
        id="YouTubeProfileDesktop"
        component={ProfilePreview}
        schema={previewSchema}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "youtube", device: "desktop", example: "First account", focusFrame: 38 }}
      />
      <Composition
        id="TikTokProfileDesktop"
        component={ProfilePreview}
        schema={previewSchema}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "tiktok", device: "desktop", example: "First account", focusFrame: 38 }}
      />
      <Composition
        id="BlueskyProfileDesktop"
        component={ProfilePreview}
        schema={previewSchema}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "bluesky", device: "desktop", example: "First account", focusFrame: 38 }}
      />
      <Composition
        id="LinkedInProfileDesktop"
        component={ProfilePreview}
        schema={previewSchema}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "linkedin", device: "desktop", example: "First account", focusFrame: 38 }}
      />
    </Folder>
    <Folder name="Mobile">
      <Composition
        id="FacebookProfileMobile"
        component={ProfilePreview}
        schema={previewSchema}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "facebook", device: "mobile", example: "First account", focusFrame: 38 }}
      />
      <Composition
        id="InstagramProfileMobile"
        component={ProfilePreview}
        schema={previewSchema}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "instagram", device: "mobile", example: "First account", focusFrame: 38 }}
      />
      <Composition
        id="XProfileMobile"
        component={ProfilePreview}
        schema={previewSchema}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "x", device: "mobile", example: "First account", focusFrame: 38 }}
      />
      <Composition
        id="YouTubeProfileMobile"
        component={ProfilePreview}
        schema={previewSchema}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "youtube", device: "mobile", example: "First account", focusFrame: 38 }}
      />
      <Composition
        id="TikTokProfileMobile"
        component={ProfilePreview}
        schema={previewSchema}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "tiktok", device: "mobile", example: "First account", focusFrame: 38 }}
      />
      <Composition
        id="BlueskyProfileMobile"
        component={ProfilePreview}
        schema={previewSchema}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "bluesky", device: "mobile", example: "First account", focusFrame: 38 }}
      />
      <Composition
        id="LinkedInProfileMobile"
        component={ProfilePreview}
        schema={previewSchema}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={120}
        defaultProps={{ platform: "linkedin", device: "mobile", example: "First account", focusFrame: 38 }}
      />
    </Folder>
  </Folder>
);
