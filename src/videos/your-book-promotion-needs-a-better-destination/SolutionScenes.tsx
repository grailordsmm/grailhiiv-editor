import { Interactive } from "remotion";
import { BookCover, Headline, Stage, Tap } from "./Artwork";
import { InstagramProfile, profileLinkTapX, profileLinkY, profileTop } from "./InstagramProfile";
import { ReaderRoute } from "./Route";
import {
  BookPage, Post, WelcomePage, actionTapX, bookPageTop, pageBuyY, pageCoverSize, pageCoverY, postTop,
} from "./Surfaces";
import { centered, easeInOut, motion } from "./style";
import { canvasCenterX, useStoryFrame } from "./timing";

export const ConnectedJourney = () => {
  const frame = useStoryFrame("S04");
  const route = motion(frame, 42, 66);
  const showThrough = frame >= 232 ? 3 : frame >= 174 ? 2 : frame >= 120 ? 1 : frame >= 66 ? 0 : -1;
  const path = motion(frame, 106, 124, 0, 1)
    + motion(frame, 160, 178, 0, 1) + motion(frame, 218, 236, 0, 1);
  const purchase = motion(frame, 232, 245);
  const scale = 0.88;
  const surfaceTop = showThrough <= 0 ? postTop : showThrough === 1 ? profileTop : bookPageTop;
  return (
    <Stage>
      <div style={{opacity: motion(frame, 13, 51, 1, 0)}}>
        <WelcomePage trail={1} pulse={1} />
      </div>
      <div style={{opacity: route}}>
        <ReaderRoute y={173} position={path} showThrough={showThrough} />
      </div>
      {frame >= 52 && (
        <Interactive.Div name="Current reader step" style={{
          position: "absolute", inset: 0, transformOrigin: "top center",
          translate: `0px ${313 - surfaceTop * scale}px`, scale,
          opacity: motion(frame, 52, 66),
        }}>
          {showThrough <= 0 && <Post details={1} />}
          {showThrough === 1 && <InstagramProfile bioUpdated linkUpdated linkFocusFrame={138} />}
          {showThrough >= 2 && <>
            <BookPage action={purchase} />
            <Tap x={actionTapX} y={pageBuyY} opacity={motion(frame, 235, 243, 0, 0.9) * motion(frame, 249, 265, 1, 0)}
              pulse={motion(frame, 241, 260)} />
          </>}
        </Interactive.Div>
      )}
    </Stage>
  );
};

export const ProfileAndPageEdit = () => {
  const frame = useStoryFrame("S05");
  const clearPage = motion(frame, 94, 118, 0, 1, easeInOut);
  return (
    <Stage>
      {frame < 80 ? (
        <>
          <InstagramProfile bioUpdated={frame >= 15} linkUpdated={frame >= 28} linkFocusFrame={31} />
          <Tap x={profileLinkTapX} y={profileLinkY} pulse={motion(frame, 70, 80)} opacity={motion(frame, 66, 72)} />
        </>
      ) : (
        <BookPage clean={clearPage} action={motion(frame, 103, 118)} />
      )}
    </Stage>
  );
};

export const ReaderRouteRecap = () => {
  const frame = useStoryFrame("S06");
  const reframe = motion(frame, 20, 47, 0, 1, easeInOut);
  const path = motion(frame, 48, 96, 0, 3);
  const showThrough = frame >= 96 ? 3 : frame >= 76 ? 2 : frame >= 60 ? 1 : frame >= 48 ? 0 : -1;
  return (
    <Stage>
      <div style={{opacity: motion(frame, 20, 43, 1, 0)}}>
        <BookPage showBook={false} />
      </div>
      <div style={{opacity: motion(frame, 45, 53)}}>
        <ReaderRoute y={831} position={path} showThrough={showThrough} />
      </div>
      <BookCover
        x={canvasCenterX}
        y={pageCoverY - 45 * reframe}
        size={pageCoverSize + 0.15 * reframe}
      />
      <Headline name="Closing instruction" style={{
        ...centered(973, 900), textAlign: "center", fontSize: 88, letterSpacing: -3.8,
        opacity: motion(frame, 94, 111), translate: `0px ${motion(frame, 94, 111, 14, 0)}px`,
      }}>Try it as a reader</Headline>
    </Stage>
  );
};
