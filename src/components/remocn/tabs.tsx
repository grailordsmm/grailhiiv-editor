"use client";

import { mixOklch, type RemocnTheme, useRemocnTheme } from "@/lib/remocn-ui";

export type TabsState = string;

type TabsVariant = "pill" | "underline";

export interface TabsProps {
  state?: TabsState;
  style?: TabsStyle;
  items?: string[];
  contents?: string[];
  contentHeight?: number;
  /** Let the tabs fill the width of an enclosing layout. */
  embedded?: boolean;
  variant?: TabsVariant;
  theme?: Partial<RemocnTheme>;
  className?: string;
}

const WIDTH = 440;

const DEFAULT_ITEMS = ["Account", "Password", "Settings"];

const DEFAULT_CONTENTS = [
  "Make changes to your account here.",
  "Change your password here.",
  "Manage your notification settings.",
];

export interface TabsStyle {
  indicatorOffset: number;
}

export interface TabsStyleContext {
  items: string[];
  variant: TabsVariant;
  trackBg: string;
  activeFg: string;
  inactiveFg: string;
  indicatorBg: string;
  border: string;
  radius: number;
  panelFg: string;
}

export function tabsStyleContext(
  items: string[],
  variant: TabsVariant,
  theme: RemocnTheme,
): TabsStyleContext {
  return {
    items,
    variant,
    trackBg: theme.muted,
    activeFg: theme.foreground,
    inactiveFg: theme.mutedForeground,
    indicatorBg: variant === "underline" ? theme.primary : theme.background,
    border: theme.border,
    radius: theme.radius,
    panelFg: theme.mutedForeground,
  };
}

export function tabsStyle(state: TabsState, ctx: TabsStyleContext): TabsStyle {
  const i = ctx.items.indexOf(state);
  return { indicatorOffset: i < 0 ? 0 : i };
}

export function Tabs({
  state = DEFAULT_ITEMS[0],
  style,
  items = DEFAULT_ITEMS,
  contents = DEFAULT_CONTENTS,
  contentHeight = 72,
  embedded = false,
  variant = "pill",
  theme: themeOverride,
  className,
}: TabsProps) {
  const theme = useRemocnTheme(themeOverride, "light");

  const ctx = tabsStyleContext(items, variant, theme);
  const v = style ?? tabsStyle(state, ctx);
  if (items.length === 0) return null;

  const isPill = ctx.variant === "pill";
  const trackPad = isPill ? 4 : 0;
  const offset = v.indicatorOffset / items.length;
  const segmentWidth = `calc(${100 / items.length}% - ${(trackPad * 2) / items.length}px)`;
  const indicatorX = `calc(${offset * 100}% + ${trackPad - offset * trackPad * 2}px)`;
  const rowHeight = 40;

  return (
    <div
      className={className}
      style={{
        position: embedded ? "relative" : "absolute",
        inset: embedded ? undefined : 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "transparent",
        fontFamily:
          "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div style={{ width: embedded ? "100%" : WIDTH }}>
        {}
        <div
          style={{
            position: "relative",
            height: embedded ? "var(--remocn-tabs-height, 40px)" : rowHeight,
            padding: trackPad,
            boxSizing: "border-box",
            display: "flex",
            background: isPill ? ctx.trackBg : "transparent",
            borderRadius: isPill ? ctx.radius : 0,
            borderBottom: isPill ? undefined : `1px solid ${ctx.border}`,
          }}
        >
          {}
          <div
            style={
              isPill
                ? {
                    position: "absolute",
                    top: trackPad,
                    left: indicatorX,
                    width: segmentWidth,
                    bottom: trackPad,
                    background: ctx.indicatorBg,
                    borderRadius: ctx.radius - 3,
                    boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
                  }
                : {
                    position: "absolute",
                    bottom: 0,
                    left: indicatorX,
                    width: segmentWidth,
                    height: 2,
                    background: ctx.indicatorBg,
                  }
            }
          />
          {}
          {items.map((item, i) => {
            const proximity = Math.max(0, 1 - Math.abs(i - v.indicatorOffset));
            return (
              <span
                key={item}
                aria-current={embedded && item === state ? "page" : undefined}
                style={{
                  position: "relative",
                  width: segmentWidth,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: embedded ? "inherit" : 14,
                  textAlign: "center",
                  overflowWrap: embedded ? "anywhere" : undefined,
                  fontWeight: embedded && proximity >= 0.5 ? 650 : 500,
                  letterSpacing: "-0.01em",
                  color: mixOklch(ctx.inactiveFg, ctx.activeFg, proximity),
                }}
              >
                {item}
              </span>
            );
          })}
        </div>
        {}
        {(!embedded || contentHeight > 0) && <div
          style={{
            position: "relative",
            height: contentHeight,
            marginTop: 16,
          }}
        >
          {items.map((item, i) => {
            const proximity = Math.max(0, 1 - Math.abs(i - v.indicatorOffset));
            return (
              <div
                key={item}
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: proximity,
                  fontSize: 14,
                  lineHeight: 1.5,
                  color: ctx.panelFg,
                }}
              >
                {contents[i]}
              </div>
            );
          })}
        </div>}
      </div>
    </div>
  );
}
