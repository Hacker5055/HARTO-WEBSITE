import { useEffect, useRef } from "react";

const COLORS = ["#d6ff4f", "#a68bff", "#6ce5e8", "#ff6b91", "#ffffff"];
const CELL = 6;

type Part = { x: number; y: number; vx: number; vy: number; life: number; max: number; c: string; g: number; s: number };

/** Pixel mouse-trail + confetti bursts. Trigger bursts with window event "harto:burst". */
export function PixelFX() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let parts: Part[] = [];
    let raf = 0;
    let running = false;
    let last = 0;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let lastTrail = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      last = t;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts = parts.filter((p) => p.life > 0);
      for (const p of parts) {
        p.life -= dt;
        p.vy += p.g * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const k = Math.max(0, p.life / p.max);
        ctx.globalAlpha = Math.min(1, k * 1.6);
        ctx.fillStyle = p.c;
        const size = Math.max(CELL / 2, Math.round((p.s * (0.5 + k * 0.5)) / (CELL / 2)) * (CELL / 2));
        ctx.fillRect(Math.round(p.x / CELL) * CELL, Math.round(p.y / CELL) * CELL, size, size);
      }
      ctx.globalAlpha = 1;
      if (parts.length) {
        raf = requestAnimationFrame(loop);
      } else {
        running = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    const kick = () => {
      if (!running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - lastTrail < 32) return;
      lastTrail = now;
      parts.push({
        x: mx + (Math.random() - 0.5) * 8,
        y: my + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 30,
        vy: 10 + Math.random() * 30,
        life: 0.55,
        max: 0.55,
        c: COLORS[Math.floor(Math.random() * 4)],
        g: 60,
        s: CELL,
      });
      kick();
    };

    const burst = (e: Event) => {
      const d = (e as CustomEvent<{ x?: number; y?: number; n?: number }>).detail || {};
      const x = d.x ?? mx;
      const y = d.y ?? my;
      const n = d.n ?? 46;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 120 + Math.random() * 380;
        const life = 0.7 + Math.random() * 0.8;
        parts.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 140,
          life,
          max: life,
          c: COLORS[Math.floor(Math.random() * COLORS.length)],
          g: 700,
          s: CELL * (Math.random() > 0.7 ? 2 : 1),
        });
      }
      kick();
    };

    const onClick = (e: MouseEvent) => {
      burst(new CustomEvent("harto:burst", { detail: { x: e.clientX, y: e.clientY, n: 14 } }));
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("harto:burst", burst);
    window.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("harto:burst", burst);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return <canvas ref={ref} className="pixel-fx" aria-hidden="true" />;
}
