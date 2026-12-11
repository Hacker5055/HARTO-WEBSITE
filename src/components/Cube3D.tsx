import type { CSSProperties } from "react";

type Props = {
  size?: number;
  faces?: string[];
  mode?: "spin" | "tumble" | "still";
  duration?: number;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
};

/** A pure-CSS 3D cube with pixel-styled faces. */
export function Cube3D({
  size = 110,
  faces = ["H", "8", "0", "8", "✦", "◆"],
  mode = "spin",
  duration = 14,
  className = "",
  style,
  onClick,
}: Props) {
  return (
    <div
      className={`cube-wrap ${className}`}
      style={{ ["--s" as string]: `${size}px`, ["--d" as string]: `${duration}s`, ...style }}
      onClick={onClick}
    >
      <div className={`cube3d ${mode}`}>
        {faces.slice(0, 6).map((f, i) => (
          <i key={i} className={`f${i}`}>
            <span>{f}</span>
          </i>
        ))}
      </div>
    </div>
  );
}
