import { Interactive } from "remotion";
import { SocialProfileMockup } from "@/components/social-profiles/SocialProfileMockup";
import type { ProfileFields } from "@/components/social-profiles/model";
import { BOOK_AUTHOR } from "./Artwork";
import { centered } from "./style";
import "./instagram-profile.css";

const assets = "your-book-promotion-needs-a-better-destination";
const book = `${assets}/profile-book.png`;
const ferry = `${assets}/profile-ferry.png`;
const coast = `${assets}/profile-coast.png`;
const authorSite = "mirafenwick.example";

const authorProfile = {
  name: BOOK_AUTHOR,
  handle: "@mirafenwick",
  avatar: `${assets}/profile-avatar.png`,
  metrics: [
    { label: "Posts", value: "3" },
    { label: "Followers", value: "284" },
    { label: "Following", value: "91" },
  ],
  highlights: [
    { title: "Books", image: book },
    { title: "Ferries", image: ferry },
    { title: "Coast", image: coast },
  ],
  media: [
    { title: "Ferry to Glasswick", image: book },
    { title: "Ferry illustration", image: ferry },
    { title: "Moon over the coast", image: coast },
  ],
} satisfies ProfileFields;

export const profileTop = 151;
export const profileBioY = 460;
export const profileLinkTapX = 168;
export const profileLinkY = 517;

export const InstagramProfile = ({
  bioUpdated = false,
  linkUpdated = false,
  linkFocusFrame = -60,
}: {
  bioUpdated?: boolean;
  linkUpdated?: boolean;
  linkFocusFrame?: number;
}) => (
  <Interactive.Div name="Mira Fenwick · Instagram profile" className="destination-instagram" style={centered(profileTop, 848)}>
    <SocialProfileMockup
      platform="instagram"
      device="mobile"
      profile={{
        ...authorProfile,
        description: bioUpdated ? "Coastal mystery author" : "A bit of everything.",
        website: linkUpdated ? `${authorSite}/glasswick` : authorSite,
      }}
      actionLabel="Follow"
      secondaryActionLabel="Message"
      showMore={false}
      focusTarget="website"
      focusFrame={linkFocusFrame}
      viewportHeight={869}
    />
  </Interactive.Div>
);
