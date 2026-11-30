import { Interactive } from "remotion";
import { ActionRow, Avatar, BOOK_AUTHOR, BookCover, Panel, Rule, Tap } from "./Artwork";
import { centered, colors, motion, place } from "./style";
import { canvasCenterX } from "./timing";

const panelWidth = 896;
const actionWidth = 768;
export const postTop = 343;
export const bookPageTop = 165;
export const pageCoverY = 523;
export const pageCoverSize = 1.57;
export const pageBuyY = 928;
export const postLinkY = 939;
export const actionTapX = 878;

export const Post = ({details = 0, showLink = 0}: {
  details?: number; showLink?: number;
}) => (
  <>
    <Panel style={{...centered(postTop, panelWidth), height: 660}} />
    <div style={{...centered(412, 810), height: 458, borderRadius: 27,
      background: "linear-gradient(151deg,#284447,#192f33 56%,#21383a)",
    }} />
    <div style={{...place(137, 351), width: 640, height: 57, opacity: details}}>
      <Avatar x={31} y={28} diameter={49} />
      <Interactive.Div name="Post author" style={{
        ...place(70, 4), fontWeight: 650, fontSize: 43, lineHeight: 1.06,
      }}>{BOOK_AUTHOR}</Interactive.Div>
    </div>
    <div style={{...place(883, 373), width: 52, display: "flex", gap: 7, opacity: .78}}>
      <div style={{width: 7, height: 7, background: colors.muted, borderRadius: 10}} />
      <div style={{width: 7, height: 7, background: colors.muted, borderRadius: 10}} />
      <div style={{width: 7, height: 7, background: colors.muted, borderRadius: 10}} />
    </div>
    <BookCover x={canvasCenterX} y={640} size={1.25} />
    <ActionRow label="View profile" x={canvasCenterX} y={postLinkY} width={actionWidth} opacity={showLink} />
  </>
);

export const WelcomePage = ({trail = 0, pulse = 0, trailOpacity = 1}: {
  trail?: number; pulse?: number; trailOpacity?: number;
}) => (
  <>
    <Panel style={{...centered(162, panelWidth), height: 772}} />
    <Interactive.Div name="General landing page" style={{
      ...place(157, 227), fontSize: 86, fontWeight: 710, letterSpacing: -4.1, lineHeight: 1,
    }}>Welcome</Interactive.Div>
    <Rule x={157} y={352} width={762} color="#3D5556" />
    <Rule x={157} y={396} width={580} height={18} color="#466060" />
    <Rule x={157} y={441} width={433} height={13} color="#394f51" />
    <Rule x={438} y={541} width={445} height={16} color="#405b5a" />
    <Rule x={438} y={591} width={348} height={12} color="#344d4f" />
    <Rule x={438} y={630} width={404} height={13} color="#344d4f" />
    <Rule x={438} y={701} width={252} height={16} color="#405b5a" />
    <BookCover x={283} y={631} size={0.72} />
    <div aria-hidden style={{
      ...place(603, 818), width: 166, height: 56, borderRadius: 28,
      border: "3px dashed #7b9390", boxSizing: "border-box", opacity: 0.74,
    }} />
    <div aria-hidden style={{...place(306, 842), opacity: trailOpacity}}>
      <div style={{width: 223, height: 8, borderRadius: 10, background: "#54716f"}} />
      <div style={{...place(0, 0), width: 223 * trail, height: 8, borderRadius: 10, background: colors.amber}} />
    </div>
    <Tap x={306 + 223 * trail} y={846} pulse={pulse} opacity={trailOpacity} />
  </>
);

export const BookPage = ({clean = 1, action = 1, showBook = true}: {
  clean?: number; action?: number; showBook?: boolean;
}) => {
  const competing = 1 - clean;
  return (
    <>
      <Panel style={{...centered(bookPageTop, panelWidth), height: 850}} />
      <div style={{...place(161, 279), opacity: competing}}>
        <Rule x={0} y={0} width={566} height={20} color="#47615f" />
        <Rule x={0} y={49} width={381} height={13} color="#405756" />
        <Rule x={304} y={169} width={350} height={17} color="#48605d" />
        <Rule x={304} y={216} width={424} height={13} color="#344d4f" />
        <Rule x={304} y={250} width={376} height={14} color="#344d4f" />
        <Rule x={304} y={320} width={294} height={16} color="#4a605d" />
        <Rule x={304} y={367} width={391} height={13} color="#344d4f" />
        <Rule x={0} y={574} width={649} height={16} color="#415e5b" />
      </div>
      <div style={{
        ...centered(207, 796), height: 636, borderRadius: 29,
        background: "radial-gradient(ellipse at 45% 42%, #325358 0%, #233c3f 66%, #1d3437 100%)",
        opacity: clean,
      }} />
      {showBook && <BookCover
        x={motion(clean, 0, 1, 304, canvasCenterX)}
        y={motion(clean, 0, 1, 599, pageCoverY)}
        size={motion(clean, 0, 1, 0.84, pageCoverSize)}
        rotate={motion(clean, 0, 1, -3, 0)}
      />}
      <ActionRow label="Buy book" x={canvasCenterX} y={pageBuyY} width={actionWidth} primary opacity={action * clean} />
    </>
  );
};
