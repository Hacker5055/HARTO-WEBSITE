import { useEffect, useRef } from "react";

const COLORS = ["#a68bff", "#6ce5e8", "#d6ff4f", "#ffffff", "#ff6b91"];

type P = { x: number; y: number; vy: number; vx: number; c: string; a: number; s: number; depth: number; tw: number };

/** Low-res parallax pixel rain / starfield that sits behind the whole page. */
export function PixelBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const S = 4;
    let w = 0;
    let h = 0;
    let parts: P[] = [];
    let raf = 0;
    let last = 0;
    let scrollY = window.scrollY;

    const mk = (): P => {
      const depth = Math.random();
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vy: 2 + depth * 9,
        vx: (Math.random() - 0.5) * 1.5,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        a: 0.12 + depth * 0.45,
        s: depth > 0.85 ? 2 : 1,
        depth,
        tw: Math.random() * 6,
      };
    };

    const resize = () => {
      w = Math.ceil(window.innerWidth / S);
      h = Math.ceil(window.innerHeight / S);
      canvas.width = w;
      canvas.height = h;
      const count = Math.min(130, Math.floor((w * h) / 380));
      parts = Array.from({ length: count }, mk);
    };

    const onScroll = () => (scrollY = window.scrollY);

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (t - last < 40) return;
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y += p.vy * dt;
        p.x += p.vx * dt;
        if (p.y > h) {
          p.y = -2;
          p.x = Math.random() * w;
        }
        const par = (scrollY / S) * 0.08 * p.depth;
        const yy = (((p.y - par) % h) + h) % h;
        const tw = 0.6 + 0.4 * Math.sin(t / 400 + p.tw);
        ctx.globalAlpha = p.a * tw;
        ctx.fillStyle = p.c;
        ctx.fillRect(Math.floor(p.x), Math.floor(yy), p.s, p.s);
      }
      ctx.globalAlpha = 1;
    };

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={ref} className="pixel-bg" aria-hidden="true" />;
}
