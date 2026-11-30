import type { CSSProperties } from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "@/components/remocn/backdrop";
import { BentoGrid, BentoTileSurface } from "@/components/remocn/bento-build/tiles";
import { Button } from "@/components/remocn/button";
import { LinkIconStatic } from "@/components/remocn/icon-link";
import { Resizable } from "@/components/remocn/resizable";
import { Tabs } from "@/components/remocn/tabs";
import { geistStyle } from "@/lib/video-font";
import { getProfileLayout, type ProfileDevice, type ProfileFields, type ProfileMedia, type ProfilePlatform } from "./model";
import { ProfileChrome } from "./ProfileChrome";
import "./profile.css";

type FocusTarget = "action" | "website" | "about" | "tabs";
export type SocialProfileMockupProps = {
  readonly platform: ProfilePlatform;
  readonly device: ProfileDevice;
  readonly profile: ProfileFields;
  readonly focusTarget?: FocusTarget;
  readonly focusFrame?: number;
  readonly activeTab?: string;
  readonly sections?: readonly string[];
  readonly actionLabel?: string | null;
  readonly secondaryActionLabel?: string;
  readonly showMore?: boolean;
  readonly viewportHeight?: CSSProperties["maxHeight"];
  readonly style?: CSSProperties;
};

const asset = (path: string) => /^(https?:|data:)/.test(path) ? path : staticFile(path);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const ProfileAvatar = ({ profile }: { profile: ProfileFields }) => {
  const words = profile.name.trim().split(/\s+/);
  const initials = words.length === 1 && /^[A-Z]{2,4}$/.test(words[0])
    ? words[0]
    : words.slice(0, 2).map((word) => word[0]).join("").toUpperCase();

  return (
    <div className="social-profile__avatar" aria-hidden="true">
      {profile.avatar ? <Img src={asset(profile.avatar)} alt="" /> : <span>{initials}</span>}
    </div>
  );
};

const MediaThumbnail = ({ item }: { item: ProfileMedia }) => item.image ? (
  <div className="social-profile__media-image">
    <Img src={asset(item.image)} alt="" />
    {item.duration && <span className="social-profile__duration">{item.duration}</span>}
  </div>
) : null;

const ProfileMediaSection = ({ profile, platform }: { profile: ProfileFields; platform: ProfilePlatform }) => {
  const { kind } = getProfileLayout(platform);
  const items = profile.media ?? [];
  const gallery = kind === "gallery";
  const channel = kind === "channel";
  const post = kind === "page" || kind === "feed";
  const showSourceHeading = Boolean(profile.contentLabel) && gallery;
  if (items.length === 0) return null;

  return (
    <section className="social-profile__media" aria-label={profile.contentLabel ?? "Profile media"}>
      {platform === "linkedin" && <h3 className="social-profile__card-heading">Posts</h3>}
      {showSourceHeading && <p className="social-profile__media-source">{profile.contentLabel}</p>}
      <BentoGrid
        columns={gallery ? 3 : 1}
        gap={gallery ? "var(--profile-grid-gap)" : ".65em"}
        tile={{ radius: gallery ? ".35em" : ".65em", fill: "var(--profile-paper)" }}
        tileClassName="social-profile__item"
        items={items.map((item, index) => ({
          key: `${item.url ?? item.title}-${index}`,
          content: (
            <>
              {post && (
                <div className="social-profile__author">
                  <ProfileAvatar profile={profile} />
                  <div>
                    <strong>{profile.name}</strong>
                    {(item.meta ?? profile.contentLabel ?? profile.handle) && <p>{item.meta ?? profile.contentLabel ?? profile.handle}</p>}
                  </div>
                </div>
              )}
              {!post && <MediaThumbnail item={item} />}
              <figcaption>
                <strong>{item.title}</strong>
                {item.description && <p>{item.description}</p>}
                {channel && (item.meta ?? profile.contentLabel) && <p className="social-profile__item-note">{item.meta ?? profile.contentLabel}</p>}
              </figcaption>
              {post && <MediaThumbnail item={item} />}
            </>
          ),
        }))}
      />
    </section>
  );
};

export const SocialProfileMockup = ({
  platform,
  device,
  profile,
  focusTarget,
  focusFrame = 38,
  activeTab,
  sections,
  actionLabel,
  secondaryActionLabel,
  showMore,
  viewportHeight,
  style,
}: SocialProfileMockupProps) => {
  const frame = useCurrentFrame();
  const layout = getProfileLayout(platform);
  const desktop = device === "desktop";
  const page = layout.kind === "page";
  const cardDescription = profile.intro ?? profile.description;
  const hasCover = layout.kind !== "gallery" && Boolean(profile.cover);
  const handleFirst = Boolean(profile.handle) && (platform === "instagram" || platform === "tiktok");
  const action = actionLabel === undefined ? layout.action : actionLabel;
  const target = focusTarget ?? (action || secondaryActionLabel ? "action" : "about");
  const focus = interpolate(frame - focusFrame, [-7, 0, 9, 28, 50], [0, 0.25, 1, 0.8, 0], clamp);
  const highlighted = (region: FocusTarget) => ({ "--profile-focus": region === target ? focus : 0 }) as CSSProperties;
  const sectionLabels = sections ?? layout.tabs;
  const selected = activeTab && sectionLabels.includes(activeTab) ? activeTab : sectionLabels[0];
  const hasMedia = Boolean(profile.media?.length);
  const theme = {
    primary: layout.accent,
    primaryForeground: "#ffffff",
    background: "#fffefa",
    secondary: layout.tint,
    secondaryForeground: layout.accent,
    radius: 11,
    foreground: "#222933",
    mutedForeground: "#52606a",
    border: "#dedfdc",
    input: "#dedfdc",
  };
  const detailLink = profile.website && (
    <p className="social-profile__link" style={highlighted("website")}>
      <LinkIconStatic className="social-profile__nav-icon" />
      <span>{profile.website}</span>
    </p>
  );
  const showMenu = showMore ?? (Boolean(action) && layout.more && (desktop || platform !== "linkedin"));
  const showActions = Boolean(action || secondaryActionLabel || showMenu);
  const actionState = target === "action" && frame >= focusFrame + 6 && frame < focusFrame + 12 ? "press" : "idle";
  const actions = showActions && (
    <div className="social-profile__actions" data-secondary={Boolean(secondaryActionLabel)}>
      {action && (
        <div className="social-profile__action social-profile__action--primary" style={highlighted("action")}>
          <Button label={action} theme={theme} state={actionState} />
        </div>
      )}
      {secondaryActionLabel && (
        <div className="social-profile__action social-profile__action--secondary" style={action ? undefined : highlighted("action")}>
          <Button label={secondaryActionLabel} variant="secondary" theme={theme} state={action ? "idle" : actionState} />
        </div>
      )}
      {showMenu && (
        <div className="social-profile__action social-profile__action--more">
          <Button label="More" variant="outline" theme={theme} />
        </div>
      )}
    </div>
  );
  const metrics = Boolean(profile.metrics?.length) && (
    <dl className="social-profile__metrics">
      {profile.metrics?.map(({ label, value }) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
  const aboutTitle = platform === "facebook" ? "Intro" : "About";
  const aboutCard = page && Boolean(cardDescription || profile.website) && (
    <BentoTileSurface as="section" aria-label={aboutTitle} className="social-profile__about-card" radius=".65em" fill="var(--profile-paper)" style={highlighted("about")}>
      <h3>{aboutTitle}</h3>
      {cardDescription && <p>{cardDescription}</p>}
      {detailLink}
    </BentoTileSurface>
  );
  const mediaGrid = hasMedia && <ProfileMediaSection profile={profile} platform={platform} />;
  const postsFirst = platform === "facebook" && !desktop && selected !== "About";
  const name = handleFirst ? profile.handle?.replace(/^@/, desktop ? "" : "@") : profile.name;
  const caption = handleFirst ? platform === "tiktok" && desktop ? profile.name : undefined : profile.handle ?? profile.subtitle;
  const toolbarTitle = !desktop && handleFirst ? profile.handle?.replace(/^@/, "") ?? layout.label : layout.label;

  return (
    <div className="social-profile-container" style={{ ...geistStyle, ...style }}>
      <BentoTileSurface
        as="article"
        data-platform={platform}
        data-device={device}
        data-cover={hasCover}
        className={`social-profile social-profile--${device} social-profile--${layout.kind}`}
        aria-label={`${profile.name} ${layout.label} profile`}
        radius="var(--profile-radius)"
        fill="var(--profile-paper)"
        shadow="0 1.15em 2.6em rgb(25 36 46 / 14%)"
        style={{ "--profile-accent": layout.accent, "--profile-tint": layout.tint, maxHeight: viewportHeight } as CSSProperties}
      >
        <ProfileChrome platform={platform} device={device} label={layout.label} title={toolbarTitle} theme={theme}>
          {hasCover && profile.cover && (
            <div className="social-profile__cover">
              <Backdrop fill={{ type: "image", src: asset(profile.cover), position: profile.coverPosition ?? "center 45%" }} />
            </div>
          )}
          <header className="social-profile__identity">
            <div className="social-profile__portrait"><ProfileAvatar profile={profile} /></div>
            {!(platform === "instagram" && !desktop) && (
              <div className="social-profile__name">
                <h2>{name}</h2>
                {caption && <p>{caption}</p>}
              </div>
            )}
            {metrics}
            {(profile.description || (!page && profile.website) || platform === "instagram") && (
              <section className="social-profile__about" aria-label="Profile details" style={highlighted("about")}>
                {platform === "instagram" && (!desktop || handleFirst) && <strong>{profile.name}</strong>}
                {profile.description && <p>{profile.description}</p>}
                {!page && detailLink}
              </section>
            )}
            {actions}
          </header>
          {Boolean(profile.highlights?.length) && (
            <section className="social-profile__highlights" aria-label="Highlights">
              {profile.highlights?.map(({ image, title, url }) => (
                <figure key={url ?? title}>
                  {image ? <Img src={asset(image)} alt="" /> : <span aria-hidden>{title[0]}</span>}
                  <figcaption>{title}</figcaption>
                </figure>
              ))}
            </section>
          )}
          {sectionLabels.length > 0 && (
            <nav className="social-profile__tabs" aria-label="Profile sections" style={highlighted("tabs")}>
              <Tabs items={[...sectionLabels]} state={selected} contents={[]} contentHeight={0} variant="underline" theme={theme} embedded />
            </nav>
          )}
          {(aboutCard || hasMedia) && (
            <div className="social-profile__body">
              {desktop && aboutCard && hasMedia
                ? <Resizable first={aboutCard} second={mediaGrid} ratio={platform === "linkedin" ? 0.47 : 0.36} embedded separator="none" gap=".8em" />
                : postsFirst ? <>{mediaGrid}{aboutCard}</> : <>{aboutCard}{mediaGrid}</>}
            </div>
          )}
        </ProfileChrome>
      </BentoTileSurface>
    </div>
  );
};
