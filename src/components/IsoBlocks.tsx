import type { CSSProperties } from "react";

export type IsoBlock = {
  x: number;
  y: number;
  h: number;
  c: string;
  w?: number;
  d?: number;
  delay?: number;
};

type Props = {
  blocks: IsoBlock[];
  unit?: number;
  className?: string;
  style?: CSSProperties;
};

/** Isometric pixel blocks built with real CSS 3D transforms. */
export function IsoBlocks({ blocks, unit = 38, className = "", style }: Props) {
  return (
    <div className={`iso ${className}`} style={style} aria-hidden="true">
      <div className="iso-plane">
        {blocks.map((b, i) => (
          <div
            key={i}
            className="blk"
            style={{
              left: b.x * unit,
              top: b.y * unit,
              width: (b.w ?? 1) * unit,
              height: (b.d ?? 1) * unit,
              ["--h" as string]: `${b.h * unit * 0.8}px`,
              ["--c" as string]: b.c,
              animationDelay: `${b.delay ?? i * 0.25}s`,
            }}
          >
            <i className="t" />
            <i className="fr" />
            <i className="rt" />
          </div>
        ))}
      </div>
    </div>
  );
}
