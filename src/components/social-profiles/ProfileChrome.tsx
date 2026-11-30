import type { ReactNode } from "react";
import { ArrowLeftIconStatic } from "@/components/remocn/icon-arrow-left";
import { BellIconStatic } from "@/components/remocn/icon-bell";
import { BookmarkIconStatic } from "@/components/remocn/icon-bookmark";
import { HomeIconStatic } from "@/components/remocn/icon-home";
import { LayoutGridIconStatic } from "@/components/remocn/icon-layout-grid";
import { MenuIconStatic } from "@/components/remocn/icon-menu";
import { MessageCircleIconStatic } from "@/components/remocn/icon-message-circle";
import { PlusIconStatic } from "@/components/remocn/icon-plus";
import { SearchIconStatic } from "@/components/remocn/icon-search";
import { UserIconStatic } from "@/components/remocn/icon-user";
import { UsersIconStatic } from "@/components/remocn/icon-users";
import { VideoIconStatic } from "@/components/remocn/icon-video";
import { Input } from "@/components/remocn/input";
import { Resizable } from "@/components/remocn/resizable";
import type { RemocnTheme } from "@/lib/remocn-ui";
import type { ProfileDevice, ProfilePlatform } from "./model";

const navIcons = {
  Home: HomeIconStatic,
  "For You": HomeIconStatic,
  Search: SearchIconStatic,
  Explore: SearchIconStatic,
  Notifications: BellIconStatic,
  Messages: MessageCircleIconStatic,
  Chat: MessageCircleIconStatic,
  Inbox: MessageCircleIconStatic,
  Saved: BookmarkIconStatic,
  Bookmarks: BookmarkIconStatic,
  Subscriptions: BookmarkIconStatic,
  Create: PlusIconStatic,
  Post: PlusIconStatic,
  Profile: UserIconStatic,
  You: UserIconStatic,
  Groups: UsersIconStatic,
  Friends: UsersIconStatic,
  Following: UsersIconStatic,
  "My Network": UsersIconStatic,
  Videos: VideoIconStatic,
  Watch: VideoIconStatic,
  Shorts: VideoIconStatic,
  Reels: VideoIconStatic,
  LIVE: VideoIconStatic,
  Marketplace: LayoutGridIconStatic,
  Pages: LayoutGridIconStatic,
  Feeds: LayoutGridIconStatic,
  Jobs: LayoutGridIconStatic,
  Menu: MenuIconStatic,
};

type NavItem = keyof typeof navIcons;
type Navigation = {
  rail?: readonly NavItem[];
  toolbar?: readonly NavItem[];
  dock: readonly NavItem[];
  active: NavItem;
};

const navigation: Record<ProfilePlatform, Navigation> = {
  facebook: { rail: ["Home", "Watch", "Marketplace", "Groups", "Pages", "Saved"], toolbar: ["Home", "Friends", "Videos", "Notifications", "Messages"], dock: ["Home", "Friends", "Videos", "Marketplace", "Notifications", "Menu"], active: "Home" },
  instagram: { rail: ["Home", "Search", "Explore", "Reels", "Messages", "Notifications", "Create", "Profile"], toolbar: ["Home", "Messages", "Create", "Notifications", "Profile"], dock: ["Home", "Search", "Create", "Reels", "Profile"], active: "Profile" },
  x: { rail: ["Home", "Explore", "Notifications", "Messages", "Bookmarks", "Profile"], dock: ["Home", "Search", "Notifications", "Messages", "Profile"], active: "Profile" },
  youtube: { rail: ["Home", "Shorts", "Subscriptions", "You", "Saved"], toolbar: ["Create", "Notifications", "You"], dock: ["Home", "Shorts", "Create", "Subscriptions", "You"], active: "You" },
  tiktok: { rail: ["For You", "Explore", "Following", "LIVE", "Profile"], toolbar: ["Create", "Notifications", "Profile"], dock: ["Home", "Friends", "Create", "Inbox", "Profile"], active: "Profile" },
  bluesky: { rail: ["Home", "Search", "Notifications", "Chat", "Feeds", "Profile"], dock: ["Home", "Search", "Chat", "Notifications", "Profile"], active: "Profile" },
  linkedin: { toolbar: ["Home", "My Network", "Jobs", "Messages", "Notifications", "You"], dock: ["Home", "My Network", "Post", "Notifications", "Jobs"], active: "Home" },
};

const NavItems = ({ items, active }: { items: readonly NavItem[]; active: NavItem }) => (
  items.map((label) => {
    const Icon = navIcons[label];
    return (
      <span key={label} className="social-profile__nav-item" data-active={label === active}>
        <Icon className="social-profile__nav-icon" />
        <span className="social-profile__nav-label">{label}</span>
      </span>
    );
  })
);

const SearchField = ({ placeholder, theme }: { placeholder: string; theme: Partial<RemocnTheme> }) => (
  <div className="social-profile__search">
    <Input size="sm" fullWidth placeholder={placeholder} value="" theme={theme} className="social-profile__search-input" />
    <SearchIconStatic className="social-profile__nav-icon" />
  </div>
);

export const ProfileChrome = ({ platform, device, label, title, theme, children }: {
  platform: ProfilePlatform;
  device: ProfileDevice;
  label: string;
  title: string;
  theme: Partial<RemocnTheme>;
  children: ReactNode;
}) => {
  const nav = navigation[platform];
  const desktop = device === "desktop";
  const railHasName = platform === "x" || platform === "bluesky";
  const centeredMobileTitle = !["facebook", "youtube", "linkedin"].includes(platform);
  const rail = nav.rail && (
    <nav className="social-profile__rail" aria-label={`${label} navigation`}>
      {railHasName && <span className="social-profile__wordmark">{label}</span>}
      <NavItems items={nav.rail} active={nav.active} />
    </nav>
  );
  const main = (
    <div className="social-profile__main">
      {desktop && platform === "x" && (
        <div className="social-profile__toolbar social-profile__toolbar--inner">
          <ArrowLeftIconStatic className="social-profile__nav-icon" />
          <SearchField placeholder="Search X" theme={theme} />
        </div>
      )}
      {children}
    </div>
  );

  return (
    <>
      {desktop && !railHasName && (
        <div className="social-profile__toolbar">
          <span className="social-profile__wordmark">{label}</span>
          <SearchField placeholder={platform === "facebook" ? "Search Facebook" : "Search"} theme={theme} />
          {nav.toolbar && (
            <nav className="social-profile__toolbar-nav" aria-label={`${label} navigation`}>
              <NavItems items={nav.toolbar} active={nav.active} />
            </nav>
          )}
        </div>
      )}
      {!desktop && (
        <div className={`social-profile__toolbar${centeredMobileTitle ? " social-profile__toolbar--centered" : ""}`}>
          {centeredMobileTitle && <ArrowLeftIconStatic className="social-profile__nav-icon" />}
          <span className="social-profile__wordmark">{title}</span>
          {platform === "linkedin" && <SearchField placeholder="Search" theme={theme} />}
          <div className="social-profile__toolbar-tools" aria-hidden="true">
            {(platform === "instagram" || platform === "tiktok") ? <BellIconStatic className="social-profile__nav-icon" /> : <SearchIconStatic className="social-profile__nav-icon" />}
            <MenuIconStatic className="social-profile__nav-icon" />
          </div>
        </div>
      )}
      <div className="social-profile__viewport">
        {desktop && rail ? <Resizable first={rail} second={main} ratio={0.19} embedded separator="line" theme={theme} /> : main}
      </div>
      {!desktop && (
        <nav className="social-profile__dock" aria-label={`${label} navigation`}>
          <NavItems items={nav.dock} active={nav.active} />
        </nav>
      )}
    </>
  );
};
