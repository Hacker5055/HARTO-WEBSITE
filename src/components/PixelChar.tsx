import { useEffect, useRef } from "react";
import { renderChar, W, H } from "./top8Sprites";

type Props = { id: string; className?: string; animate?: boolean; label?: string };

/** Animated 24x24 pixel portrait (idle sparkle + blink), scaled with crisp pixels. */
export function PixelChar({ id, className = "", animate = true, label }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    ctx.imageSmoothingEnabled = false;
    let t = 0;
    const draw = () => renderChar(ctx, id, t, t % 26 < 2);
    draw();
    if (!animate) return;
    let visible = true;
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 })
        : null;
    io?.observe(cv);
    const iv = window.setInterval(() => {
      if (!visible || document.hidden) return;
      t++;
      draw();
    }, 140);
    return () => {
      window.clearInterval(iv);
      io?.disconnect();
    };
  }, [id, animate]);

  return <canvas ref={ref} width={W} height={H} className={`pixel-char ${className}`} role="img" aria-label={label ?? id} />;
}
