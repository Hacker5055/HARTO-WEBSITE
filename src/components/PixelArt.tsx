import type { CSSProperties } from "react";
import { SPRITES, type SpriteName } from "./sprites";

type Props = {
  name: SpriteName;
  px?: number;
  className?: string;
  style?: CSSProperties;
};

export function PixelArt({ name, px = 4, className, style }: Props) {
  const sprite = SPRITES[name] as { rows: string[]; palette: Record<string, string> };
  const h = sprite.rows.length;
  const w = sprite.rows[0].length;
  const rects: { x: number; y: number; w: number; c: string }[] = [];

  sprite.rows.forEach((row, y) => {
    let x = 0;
    while (x < w) {
      const ch = row[x];
      if (ch === ".") {
        x++;
        continue;
      }
      let run = 1;
      while (x + run < w && row[x + run] === ch) run++;
      rects.push({ x, y, w: run, c: sprite.palette[ch] ?? "#fff" });
      x += run;
    }
  });

  return (
    <svg
      aria-hidden="true"
      width={w * px}
      height={h * px}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      className={className}
      style={{ imageRendering: "pixelated", ...style }}
    >
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.c} />
      ))}
    </svg>
  );
}
