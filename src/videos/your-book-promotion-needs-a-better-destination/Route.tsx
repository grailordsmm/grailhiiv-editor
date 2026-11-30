import { Interactive } from "remotion";
import { centered, colors, place } from "./style";

const steps = ["Post", "Profile", "Book page", "Buy"] as const;
const spacing = 235;

export const ReaderRoute = ({y, position, showThrough}: {
  y: number; position: number; showThrough: number;
}) => (
  <div style={{...centered(y, 3 * spacing), height: 84}}>
    <div aria-hidden style={{
      ...place(0, -3), width: spacing * 3, height: 6, borderRadius: 6,
      background: "#486463",
    }} />
    <div aria-hidden style={{
      ...place(0, -3), width: spacing * position, height: 6, borderRadius: 6,
      background: colors.amber,
    }} />
    {steps.map((step, index) => {
      const visible = index <= showThrough;
      const active = index <= position + 0.02;
      return (
        <div key={step} style={place(spacing * index, 0)} aria-hidden={!visible}>
          <div style={{
            ...place(-13, -13), width: 26, height: 26, boxSizing: "border-box",
            borderRadius: "50%", background: active && visible ? colors.amber : colors.panel,
            border: `3px solid ${active && visible ? colors.amber : "#738b88"}`,
          }} />
          <Interactive.Div name={step} style={{
            ...place(-110, 30), width: 220, textAlign: "center", opacity: visible ? 1 : 0,
            color: index === 3 && active ? colors.amber : colors.ink,
            fontSize: 46, fontWeight: index === 3 && active ? 750 : 620,
            letterSpacing: -1.25, lineHeight: 1.09, whiteSpace: "nowrap",
          }}>{step}</Interactive.Div>
        </div>
      );
    })}
  </div>
);
