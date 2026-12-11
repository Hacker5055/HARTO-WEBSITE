import { useEffect, useRef } from "react";

type Props = {
  src: string;
  label: string;
  /** final grid resolution (pixels per side) */
  res?: number;
  className?: string;
  /** show the original, un-pixelated artwork on top */
  reveal?: boolean;
  /** play the "resolve" animation (coarse -> fine) */
  animate?: boolean;
};

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const imgCache = new Map<string, Promise<HTMLImageElement>>();
function loadImg(src: string) {
  let p = imgCache.get(src);
  if (!p) {
    p = new Promise((res, rej) => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = rej;
      im.src = src;
    });
    imgCache.set(src, p);
  }
  return p;
}

/** Draw `img` at n x n, then posterize + ordered-dither it so it reads as real pixel art. */
function pixelate(img: HTMLImageElement, n: number): HTMLCanvasElement {
  // two-step downscale for cleaner averaging
  const mid = document.createElement("canvas");
  const mw = Math.max(n * 4, 128);
  mid.width = mid.height = mw;
  const mctx = mid.getContext("2d")!;
  mctx.imageSmoothingQuality = "high";
  mctx.drawImage(img, 0, 0, mw, mw);

  const cv = document.createElement("canvas");
  cv.width = cv.height = n;
  const ctx = cv.getContext("2d", { willReadFrequently: true })!;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(mid, 0, 0, n, n);

  const data = ctx.getImageData(0, 0, n, n);
  const d = data.data;
  const L = 6; // levels per channel - 1
  const spread = 255 / L;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4;
      let r = d[i],
        g = d[i + 1],
        b = d[i + 2];
      // punchy retro saturation/contrast
      const l = 0.3 * r + 0.59 * g + 0.11 * b;
      r = l + (r - l) * 1.25;
      g = l + (g - l) * 1.25;
      b = l + (b - l) * 1.25;
      const t = (BAYER[y & 3][x & 3] / 16 - 0.5) * spread * 0.55;
      const q = (v: number) => Math.max(0, Math.min(255, Math.round((v * 1.06 - 8 + t) / spread) * spread));
      d[i] = q(r);
      d[i + 1] = q(g);
      d[i + 2] = q(b);
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(data, 0, 0);
  return cv;
}

const STEPS = [4, 6, 9, 14, 22, 34];

/** Real artwork rendered as crisp, dithered pixel art that "resolves" in. */
export function PixelPhoto({ src, label, res = 56, className = "", reveal = false, animate = true }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let dead = false;
    let timers: number[] = [];
    let io: IntersectionObserver | null = null;

    const show = (img: HTMLImageElement, n: number) => {
      const small = pixelate(img, n);
      // always paint into the final grid so the element size never changes
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, res, res);
      ctx.drawImage(small, 0, 0, res, res);
    };

    loadImg(src).then((img) => {
      if (dead) return;
      const run = () => {
        if (!animate) return show(img, res);
        const seq = [...STEPS.filter((s) => s < res), res];
        seq.forEach((n, i) => {
          timers.push(window.setTimeout(() => !dead && show(img, n), i * 85));
        });
      };
      // paint something right away so there's never an empty frame
      show(img, STEPS[0]);
      if (typeof IntersectionObserver === "undefined") return run();
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            io?.disconnect();
            run();
          }
        },
        { threshold: 0.2 },
      );
      io.observe(cv);
    });

    return () => {
      dead = true;
      timers.forEach(clearTimeout);
      timers = [];
      io?.disconnect();
    };
  }, [src, res, animate]);

  return (
    <div className={`pixel-photo ${reveal ? "reveal" : ""} ${className}`}>
      <canvas ref={ref} width={res} height={res} className="pixel-char" role="img" aria-label={label} />
      <img className="pixel-photo-real" src={src} alt="" aria-hidden="true" draggable={false} />
    </div>
  );
}
