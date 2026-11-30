import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

type TileSpan = readonly [number, number];

interface Placed {
  col: number;
  row: number;
  cols: number;
  rows: number;
}

// Shared with the registry scene so embedded grids follow its tile placement.
export function packBentoTiles(tiles: readonly { span: TileSpan }[], columns: number) {
  const taken: boolean[][] = [];
  const isFree = (r: number, c: number) => !taken[r]?.[c];
  const placed: Placed[] = [];
  for (const tile of tiles) {
    const cols = Math.max(1, Math.min(columns, tile.span[0]));
    const rows = Math.max(1, tile.span[1]);
    let done = false;
    for (let r = 0; !done; r++) {
      for (let c = 0; c + cols <= columns && !done; c++) {
        let fits = true;
        for (let dr = 0; dr < rows && fits; dr++)
          for (let dc = 0; dc < cols && fits; dc++)
            if (!isFree(r + dr, c + dc)) fits = false;
        if (!fits) continue;
        for (let dr = 0; dr < rows; dr++) {
          taken[r + dr] = taken[r + dr] ?? [];
          for (let dc = 0; dc < cols; dc++) taken[r + dr][c + dc] = true;
        }
        placed.push({ col: c, row: r, cols, rows });
        done = true;
      }
    }
  }
  return { placed, rowCount: taken.length };
}

type BentoSurface = {
  radius: CSSProperties["borderRadius"];
  fill: CSSProperties["background"];
  shadow?: CSSProperties["boxShadow"];
  glass?: boolean;
};

export function BentoTileSurface({
  as: Element = "div",
  radius,
  fill,
  shadow,
  glass = false,
  style,
  ...attributes
}: BentoSurface & HTMLAttributes<HTMLElement> & { as?: "article" | "div" | "figure" | "section" }) {
  return (
    <Element
      {...attributes}
      style={{
        borderRadius: radius,
        overflow: "hidden",
        background: fill,
        backdropFilter: glass ? "blur(24px) saturate(1.3)" : undefined,
        boxShadow: shadow,
        ...style,
      }}
    />
  );
}

type BentoGridItem = {
  key: string;
  content: ReactNode;
  span?: TileSpan;
};

export function BentoGrid({
  items,
  columns,
  gap,
  tile,
  tileClassName,
}: {
  items: readonly BentoGridItem[];
  columns: number;
  gap: CSSProperties["gap"];
  tile: BentoSurface;
  tileClassName?: string;
}) {
  const columnCount = Number.isFinite(columns) ? Math.max(1, Math.floor(columns)) : 1;
  const { placed } = packBentoTiles(items.map(({ span }) => ({ span: span ?? [1, 1] })), columnCount);
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`, gap }}>
      {items.map(({ key, content }, index) => {
        const { col, row, cols, rows } = placed[index];
        return (
          <BentoTileSurface
            {...tile}
            as="figure"
            key={key}
            className={tileClassName}
            style={{ gridColumn: `${col + 1} / span ${cols}`, gridRow: `${row + 1} / span ${rows}` }}
          >
            {content}
          </BentoTileSurface>
        );
      })}
    </div>
  );
}
