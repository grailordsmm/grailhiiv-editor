import { Interactive } from "remotion";
import { BookCover, Headline, Panel, Rule, Stage, Tap } from "./Artwork";
import { InstagramProfile, profileBioY, profileLinkTapX, profileLinkY } from "./InstagramProfile";
import { Post, WelcomePage, actionTapX, postLinkY } from "./Surfaces";
import { centered, colors, easeInOut, motion, place } from "./style";
import { useStoryFrame } from "./timing";

export const PromotionStack = () => {
  const frame = useStoryFrame("S01");
  const reveal = motion(frame, 12, 36);
  const sides = motion(frame, 92, 124);
  const routeOpacity = motion(frame, 122, 147, 1, 0);
  const pathStart = 288;
  const pathWidth = 408;
  const pathY = 1047;
  return (
    <Stage>
      <Headline name="Opening question" style={{
        ...centered(100, 940), textAlign: "center", fontSize: 100, letterSpacing: -4.8,
        opacity: motion(frame, 124, 141, 1, 0),
      }}>{"They found your\nbook. Now what?"}</Headline>
      <div style={{
        opacity: 0.85 * (1 - sides), translate: `${-sides * 132}px ${sides * 27}px`,
      }}>
        <Panel style={{...place(-129, 446), width: 395, height: 467, rotate: "-11deg"}} />
        <BookCover x={67} y={678} size={0.88} rotate={-11} />
      </div>
      <div style={{
        opacity: 0.83 * (1 - sides), translate: `${sides * 132}px ${-sides * 22}px`,
      }}>
        <Panel style={{...place(814, 446), width: 395, height: 467, rotate: "11deg"}} />
        <BookCover x={1013} y={678} size={0.88} rotate={11} />
      </div>
      <Post />
      <div aria-hidden style={{opacity: routeOpacity}}>
        <Rule x={pathStart} y={pathY - 4} width={pathWidth} color="#60817d" height={8} />
        <Rule x={pathStart} y={pathY - 4} width={pathWidth * reveal} color={colors.amber} height={8} />
        <div style={{
          ...place(754, pathY - 26), width: 52, height: 52, boxSizing: "border-box",
          border: "3px dashed #839b95", borderRadius: "50%",
        }} />
        <Tap x={pathStart + pathWidth * reveal} y={pathY} pulse={motion(frame, 36, 52)} />
      </div>
    </Stage>
  );
};

export const PostToProfile = () => {
  const frame = useStoryFrame("S02");
  const scroll = motion(frame, 0, 30, 0, -64, easeInOut);
  const link = motion(frame, 20, 32);
  return (
    <Stage>
      {frame >= 113 ? <InstagramProfile /> : (
        <Interactive.Div name="Feed post and scroll" style={{
          position: "absolute", inset: 0, translate: `0px ${scroll}px`,
        }}>
          <Post details={link} showLink={link} />
          <Tap x={actionTapX} y={postLinkY} opacity={motion(frame, 92, 100)} pulse={motion(frame, 100, 112)} />
        </Interactive.Div>
      )}
    </Stage>
  );
};

export const StalledJourney = () => {
  const frame = useStoryFrame("S03");
  const showPage = frame >= 168;
  const x = motion(frame, 75, 128, 480, profileLinkTapX, easeInOut);
  const y = motion(frame, 48, 106, profileBioY, profileLinkY, easeInOut);
  const trail = motion(frame, 232, 284, 0, 1, easeInOut);
  return (
    <Stage>
      {showPage ? (
        <WelcomePage trail={trail} pulse={motion(frame, 283, 298)} trailOpacity={motion(frame, 194, 230)} />
      ) : (
        <>
          <InstagramProfile />
          <Tap x={x} y={y} opacity={motion(frame, 14, 30)} pulse={motion(frame, 138, 156)} />
        </>
      )}
      <Headline name="Reader question" style={{
        ...centered(962, 900), textAlign: "center", fontSize: 82, letterSpacing: -3.8,
        opacity: motion(frame, 290, 299), translate: `0px ${motion(frame, 290, 299, 10, 0)}px`,
      }}>Where do I buy?</Headline>
    </Stage>
  );
};
