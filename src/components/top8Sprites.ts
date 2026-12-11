/* Procedural 24x24 pixel-art portraits for the TOP 8 section.
   Pure data/drawing code (no DOM) so it can be drawn on any ctx-like object. */

export const W = 24;
export const H = 24;
export type Grid = (string | null)[][];
export type Ctx = { fillStyle: string | CanvasGradient | CanvasPattern; fillRect: (x: number, y: number, w: number, h: number) => void };

const OUT = "#150e29";
const LASH = "#241a33";

const mk = (): Grid => Array.from({ length: H }, () => Array<string | null>(W).fill(null));
const rect = (g: Grid, x: number, y: number, w: number, h: number, c: string) => {
  for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) if (yy >= 0 && yy < H && xx >= 0 && xx < W) g[yy][xx] = c;
};
const px = (g: Grid, x: number, y: number, c: string) => rect(g, x, y, 1, 1, c);
const pxs = (g: Grid, c: string, pts: [number, number][]) => pts.forEach(([x, y]) => px(g, x, y, c));
/** draw a rect and its horizontal mirror */
const sym = (g: Grid, x: number, y: number, w: number, h: number, c: string) => {
  rect(g, x, y, w, h, c);
  rect(g, W - x - w, y, w, h, c);
};
const fill = (ctx: Ctx, c: string, x = 0, y = 0, w = W, h = H) => {
  ctx.fillStyle = c;
  ctx.fillRect(x, y, w, h);
};

/* ---------- shared body parts ---------- */
function face(g: Grid, skin: string, shade: string) {
  rect(g, 10, 17, 4, 3, shade);
  rect(g, 6, 8, 12, 9, skin);
  rect(g, 8, 17, 8, 1, skin);
}
function body(g: Grid, c: string, sh: string) {
  rect(g, 6, 19, 12, 1, c);
  rect(g, 3, 20, 18, 1, c);
  rect(g, 2, 21, 20, 3, c);
  rect(g, 2, 23, 20, 1, sh);
}
/** 3x3 anime eye. big=true gives a taller eye. */
function eye(g: Grid, x: number, y: number, iris: string, side: "l" | "r", blink: boolean, o: { low?: string; half?: boolean; lash?: string; hi?: string } = {}) {
  const lash = o.lash ?? LASH;
  if (blink) {
    rect(g, x, y + 1, 3, 1, lash);
    return;
  }
  rect(g, x, y, 3, 1, lash);
  if (o.half) {
    rect(g, x, y + 1, 3, 1, iris);
    px(g, side === "l" ? x : x + 2, y + 1, o.hi ?? "#fff");
    return;
  }
  rect(g, x, y + 1, 3, 2, iris);
  px(g, x + 1, y + 1, "#1b1426");
  px(g, side === "l" ? x : x + 2, y + 1, o.hi ?? "#fff");
  if (o.low) px(g, x + 1, y + 2, o.low);
}
const eyes = (g: Grid, iris: string, blink: boolean, o: Parameters<typeof eye>[6] = {}, y = 11) => {
  eye(g, 8, y, iris, "l", blink, o);
  eye(g, 13, y, iris, "r", blink, o);
};

/* ---------- characters ---------- */
export type CharDef = {
  draw: (g: Grid, blink: boolean, t: number) => void;
  bg: (ctx: Ctx, t: number) => void;
  fg?: (ctx: Ctx, t: number) => void;
};

const twinkle = (ctx: Ctx, t: number, c: string, pts: [number, number][]) => {
  ctx.fillStyle = c;
  pts.forEach(([x, y], i) => {
    if ((t + i) % 4 < 2) ctx.fillRect(x, y, 1, 1);
  });
};

const deku: CharDef = {
  bg: (ctx) => {
    fill(ctx, "#0c1f30");
    fill(ctx, "#102a3d", 0, 12, W, 12);
    fill(ctx, "#0a1826", 0, 20, W, 4);
  },
  draw: (g, blink) => {
    const hair = "#2f9aa0", hi = "#7be0cc", sh = "#1c5870", skin = "#f7e6d8", ss = "#d9aa98";
    rect(g, 4, 5, 16, 5, hair);
    rect(g, 3, 8, 3, 6, sh);
    rect(g, 18, 8, 3, 6, sh);
    rect(g, 7, 3, 2, 2, hair); rect(g, 10, 2, 2, 3, hair); rect(g, 13, 3, 2, 2, hair); rect(g, 16, 3, 2, 2, hair);
    rect(g, 5, 4, 2, 1, hair); rect(g, 18, 4, 2, 1, hair);
    body(g, "#2a3f86", "#1c2b63");
    face(g, skin, ss);
    eyes(g, "#58b86a", blink, {}, 11);
    rect(g, 8, 10, 3, 1, "#173b4d"); rect(g, 13, 10, 3, 1, "#173b4d");
    pxs(g, "#173b4d", [[8, 9], [15, 9]]);
    pxs(g, "#b4313a", [[9, 14], [9, 15], [14, 14], [14, 15]]);
    pxs(g, ss, [[7, 13], [7, 14], [16, 13], [16, 14]]);
    rect(g, 10, 15, 4, 1, "#7a2a35");
    pxs(g, "#fff", [[11, 15], [12, 15]]);
    // hair front
    rect(g, 6, 8, 12, 1, hair);
    pxs(g, hair, [[6, 9], [7, 9], [9, 9], [10, 9], [12, 9], [14, 9], [15, 9], [17, 9], [6, 10], [17, 10], [6, 11], [17, 11]]);
    pxs(g, hi, [[8, 8], [12, 8], [15, 8], [9, 4], [14, 4], [11, 3], [7, 5], [17, 6]]);
    // scarf
    rect(g, 5, 17, 14, 3, "#3b5fb8");
    rect(g, 6, 18, 12, 1, "#e6dcc0");
    pxs(g, "#e6dcc0", [[5, 20], [7, 20], [9, 21], [14, 21], [16, 20], [18, 20]]);
  },
  fg: (ctx, t) => {
    if (t % 6 > 4) return;
    const path: [number, number][] = [[0, 12], [1, 11], [2, 11], [3, 10], [4, 9], [5, 9], [4, 8], [5, 7], [6, 6], [7, 6], [8, 5], [9, 5], [10, 4], [11, 4]];
    ctx.fillStyle = "#4dffd2";
    path.forEach(([x, y]) => ctx.fillRect(x, y, 1, 1));
    ctx.fillStyle = "#e9fffb";
    path.filter((_, i) => i % 2 === 0).forEach(([x, y]) => ctx.fillRect(x, y, 1, 1));
  },
};

const silverWolf: CharDef = {
  bg: (ctx, t) => {
    fill(ctx, "#1a2048");
    ctx.fillStyle = "#222b5c";
    for (let i = 0; i < W; i += 4) ctx.fillRect(i, 0, 1, H);
    for (let j = 0; j < H; j += 4) ctx.fillRect(0, j, W, 1);
    twinkle(ctx, t, "#7fa2ff", [[2, 3], [20, 4], [3, 15], [21, 11]]);
  },
  draw: (g, blink) => {
    const hair = "#b3b9d1", hi = "#e3e7f5", sh = "#7c83a6", skin = "#f4dfd6", ss = "#d3a7a0";
    rect(g, 18, 8, 4, 10, hair); rect(g, 19, 16, 3, 4, sh);
    rect(g, 5, 5, 14, 6, hair); rect(g, 4, 8, 2, 8, hair);
    body(g, "#3a4bd0", "#2a35a0");
    rect(g, 9, 19, 6, 5, "#f6f6ff");
    face(g, skin, ss);
    // fur collars
    rect(g, 2, 19, 6, 3, "#f1f3ff"); rect(g, 16, 19, 6, 3, "#f1f3ff");
    pxs(g, "#f1f3ff", [[2, 18], [4, 18], [6, 18], [17, 18], [19, 18], [21, 18], [3, 22], [5, 22], [18, 22], [20, 22]]);
    pxs(g, "#c9cdea", [[3, 20], [5, 21], [18, 20], [20, 21]]);
    rect(g, 10, 18, 4, 1, "#2a2a3a"); pxs(g, "#a07bff", [[11, 18], [12, 18]]);
    eyes(g, "#9a9cb5", blink, { half: true }, 11);
    rect(g, 8, 10, 3, 1, sh); rect(g, 13, 10, 3, 1, sh);
    rect(g, 11, 15, 2, 1, "#b0736f");
    // bangs + locks
    rect(g, 6, 8, 12, 2, hair);
    rect(g, 6, 10, 2, 5, hair); rect(g, 16, 10, 2, 4, hair);
    pxs(g, hair, [[8, 10], [9, 10], [14, 10], [15, 10], [12, 10]]);
    pxs(g, "#3a6bff", [[6, 12], [6, 13], [7, 14]]);
    pxs(g, hi, [[9, 8], [13, 8], [7, 9], [16, 9], [10, 6], [14, 6]]);
    // goggles
    rect(g, 6, 2, 12, 4, "#1b1a33");
    rect(g, 7, 3, 10, 2, "#6c55e0");
    rect(g, 8, 3, 4, 1, "#a99aff");
    pxs(g, "#3a3a58", [[6, 2], [17, 2]]);
    pxs(g, "#14141c", [[17, 9], [18, 9], [17, 10], [5, 13]]);
  },
};

const huTao: CharDef = {
  bg: (ctx, t) => {
    fill(ctx, "#4d1626");
    fill(ctx, "#5e1c2e", 0, 8, W, 8);
    fill(ctx, "#3a0f1c", 0, 20, W, 4);
    twinkle(ctx, t, "#ffb347", [[2, 6], [21, 8], [3, 18], [20, 17], [1, 11]]);
  },
  draw: (g, blink) => {
    const hair = "#6e2c3c", hi = "#a24a5a", sh = "#4a1a2a", skin = "#ffe0c8", ss = "#e8b090", gold = "#e8b84a";
    rect(g, 3, 8, 4, 13, hair); rect(g, 17, 8, 4, 13, hair); rect(g, 5, 5, 14, 6, hair);
    rect(g, 3, 18, 2, 3, sh); rect(g, 19, 18, 2, 3, sh);
    body(g, "#2f2428", "#1c1519");
    rect(g, 8, 19, 8, 5, "#e9ddd2");
    rect(g, 7, 19, 2, 5, "#c4262e"); rect(g, 15, 19, 2, 5, "#c4262e");
    pxs(g, "#2f2428", [[10, 20], [13, 22], [11, 23]]);
    px(g, 8, 21, gold);
    face(g, skin, ss);
    eyes(g, "#ff6a2a", blink, { low: "#ffd26e" }, 11);
    pxs(g, "#ffe36e", [[9, 12], [14, 12]]);
    pxs(g, "#ff9b9b", [[7, 14], [16, 14]]);
    rect(g, 10, 15, 4, 1, "#c8202e"); rect(g, 11, 16, 2, 1, "#ff7a8a");
    // bangs
    rect(g, 6, 8, 12, 1, hair);
    rect(g, 6, 9, 4, 1, hair); rect(g, 14, 9, 4, 1, hair);
    pxs(g, hair, [[6, 10], [6, 11], [17, 10], [17, 11], [7, 10], [16, 10]]);
    pxs(g, hi, [[7, 8], [16, 8], [8, 9], [15, 9], [4, 12], [19, 14]]);
    // hat
    rect(g, 5, 2, 14, 5, "#f6f0e4"); rect(g, 7, 1, 10, 1, "#f6f0e4");
    rect(g, 5, 7, 14, 1, "#35292a");
    pxs(g, gold, [[11, 7], [12, 7]]);
    pxs(g, "#dcd3c2", [[6, 3], [17, 3], [5, 5], [18, 5]]);
    // round red glasses on hat
    for (const m of [0, 1]) {
      const X = (x: number) => (m ? W - 1 - x : x);
      pxs(g, gold, [[X(7), 3], [X(8), 3], [X(6), 4], [X(9), 4], [X(6), 5], [X(9), 5], [X(7), 6], [X(8), 6]]);
      pxs(g, "#d6283a", [[X(7), 4], [X(8), 4], [X(7), 5], [X(8), 5]]);
      px(g, X(8), 4, "#ff7a86");
    }
    rect(g, 10, 4, 4, 1, gold);
  },
};

const neuvillette: CharDef = {
  bg: (ctx, t) => {
    fill(ctx, "#12102a");
    fill(ctx, "#191640", 0, 6, W, 10);
    twinkle(ctx, t, "#9a8cff", [[2, 4], [21, 6], [1, 16], [22, 13], [4, 21]]);
  },
  draw: (g, blink) => {
    const hair = "#9ba6e6", hi = "#cfd6fa", sh = "#6a76bd", skin = "#f7dfc8", ss = "#d9a98e";
    rect(g, 2, 13, 20, 11, "#3d3a8e");
    rect(g, 4, 4, 16, 4, hair); rect(g, 3, 8, 3, 8, hair); rect(g, 18, 8, 3, 8, hair);
    rect(g, 7, 3, 3, 1, hair); rect(g, 12, 3, 4, 1, hair);
    body(g, "#4a43a8", "#332e80");
    rect(g, 8, 19, 8, 5, "#d8cdb8");
    rect(g, 7, 18, 3, 2, "#eee4d0"); rect(g, 14, 18, 3, 2, "#eee4d0");
    pxs(g, "#8b8168", [[11, 20], [12, 20], [11, 21], [12, 21]]);
    pxs(g, "#b8ad96", [[9, 22], [14, 22]]);
    face(g, skin, ss);
    eyes(g, "#8e6df0", blink, { low: "#e0c8ff" }, 11);
    rect(g, 8, 10, 3, 1, sh); rect(g, 13, 10, 3, 1, sh);
    pxs(g, "#b6504c", [[11, 15], [12, 15]]);
    px(g, 11, 16, "#8a3a3a");
    rect(g, 6, 7, 12, 2, hair);
    pxs(g, hair, [[6, 9], [7, 9], [8, 9], [11, 9], [12, 9], [13, 9], [16, 9], [17, 9], [6, 10], [7, 10], [6, 11], [17, 10], [17, 11], [11, 10]]);
    pxs(g, hi, [[8, 7], [12, 7], [15, 7], [9, 4], [14, 4], [5, 10], [19, 11], [4, 13]]);
    pxs(g, sh, [[4, 15], [19, 15], [5, 14], [18, 14]]);
  },
};

const teto: CharDef = {
  bg: (ctx, t) => {
    fill(ctx, "#ffd23a");
    // burst rays
    ctx.fillStyle = "#ffe36a";
    for (let i = 0; i < 12; i++) {
      const o = (i * 2 + (t >> 1)) % 24;
      ctx.fillRect(o, 0, 1, H);
    }
    fill(ctx, "#ffc41f", 0, 21, W, 3);
  },
  draw: (g, blink) => {
    const hair = "#ff2a1c", hi = "#ff7a66", sh = "#b8130f", skin = "#ffe6d6";
    rect(g, 1, 6, 4, 12, hair); rect(g, 19, 6, 4, 12, hair);
    for (let y = 7; y < 18; y += 2) { rect(g, 1, y, 4, 1, sh); rect(g, 19, y, 4, 1, sh); }
    rect(g, 5, 3, 14, 6, hair); px(g, 11, 2, hair); px(g, 12, 1, hair); px(g, 12, 2, hair);
    body(g, "#e6e6ee", "#b9b9cc");
    rect(g, 8, 19, 2, 5, "#2a2040"); rect(g, 14, 19, 2, 5, "#2a2040");
    pxs(g, "#d8a050", [[8, 21], [15, 21]]);
    face(g, skin, "#e3b8a2");
    // left eye open w/ sparkle, right eye wink
    eye(g, 8, 11, "#ff4a2a", "l", blink, { low: "#ffb04a" });
    px(g, 9, 12, "#fff"); px(g, 9, 11 + 1, "#fff"); px(g, 8, 12, "#ff9a7a"); px(g, 10, 12, "#ff9a7a");
    rect(g, 13, 12, 3, 1, "#2a1020"); pxs(g, "#2a1020", [[16, 11], [12, 12]]);
    pxs(g, "#ff9a9a", [[7, 14], [16, 14]]);
    rect(g, 10, 15, 4, 2, "#d8284a"); px(g, 10, 15, "#fff"); px(g, 12, 16, "#ff7a90"); px(g, 13, 16, "#ff7a90");
    // bangs
    rect(g, 6, 8, 12, 2, hair);
    pxs(g, hair, [[6, 10], [6, 11], [7, 10], [17, 10], [17, 11], [13, 10]]);
    pxs(g, "#fff", [[9, 7], [10, 7], [11, 8]]);
    pxs(g, hi, [[14, 8], [8, 9], [16, 5], [6, 5]]);
    // white ribbon
    rect(g, 17, 1, 5, 2, "#f2f2fb"); rect(g, 19, 3, 3, 1, "#d6d6ea");
    // V-sign hand
    rect(g, 2, 9, 4, 3, skin); rect(g, 2, 5, 1, 4, skin); rect(g, 4, 5, 1, 4, skin);
    pxs(g, "#e3b8a2", [[3, 8], [2, 11], [5, 11]]);
  },
  fg: (ctx, t) => {
    twinkle(ctx, t, "#ffffff", [[1, 3], [22, 20], [21, 8], [2, 19]]);
    twinkle(ctx, t + 2, "#ff5ca8", [[19, 5], [4, 22]]);
  },
};

const subaru: CharDef = {
  bg: (ctx, t) => {
    fill(ctx, "#0a0a10");
    fill(ctx, "#13131c", 0, 8, W, 10);
    twinkle(ctx, t, "#8c8c9c", [[2, 4], [21, 6], [1, 12], [22, 10], [20, 3], [4, 8]]);
  },
  draw: (g, blink) => {
    const hair = "#f4f2ff", hi = "#ffffff", sh = "#b8b3d4", skin = "#fbeee6", ss = "#d9bfc0";
    rect(g, 5, 4, 14, 5, hair);
    rect(g, 8, 2, 2, 2, hair); rect(g, 12, 1, 2, 3, hair); rect(g, 15, 2, 2, 2, hair); rect(g, 5, 3, 2, 2, hair); rect(g, 18, 3, 2, 2, hair);
    rect(g, 4, 8, 2, 4, sh); rect(g, 18, 8, 2, 4, sh);
    body(g, "#7a5a8e", "#583e6a");
    rect(g, 8, 18, 8, 6, "#efe3d2");
    rect(g, 10, 18, 4, 1, "#2a2030");
    face(g, skin, ss);
    eyes(g, "#3a3a52", blink, { low: "#6a6a88" }, 11);
    rect(g, 8, 9, 3, 1, sh); rect(g, 13, 9, 3, 1, sh);
    rect(g, 10, 14, 4, 2, "#7a2030"); rect(g, 10, 14, 4, 1, "#fff"); px(g, 11, 16, "#d85a6a");
    // hair front, spiky
    rect(g, 6, 8, 12, 1, hair);
    pxs(g, hair, [[6, 9], [8, 9], [11, 9], [13, 9], [15, 9], [17, 9], [6, 10], [17, 10]]);
    pxs(g, hi, [[9, 6], [13, 5], [16, 7], [7, 7]]);
    pxs(g, sh, [[10, 8], [14, 8]]);
    // dolls
    rect(g, 1, 17, 5, 5, "#fff7f7"); rect(g, 1, 17, 5, 2, "#ff9ec8"); pxs(g, "#2a1a28", [[2, 19], [4, 19]]); px(g, 3, 20, "#ff6a8a");
    rect(g, 18, 18, 5, 5, "#fff7f7"); rect(g, 18, 18, 5, 2, "#8fd0ff"); pxs(g, "#2a1a28", [[19, 20], [21, 20]]); pxs(g, "#2a2a3a", [[18, 18], [22, 18]]);
    pxs(g, "#fff", [[19, 18], [21, 18]]);
  },
};

const memcho: CharDef = {
  bg: (ctx) => {
    fill(ctx, "#2b52b0");
    fill(ctx, "#3260c0", 0, 10, W, 10);
    fill(ctx, "#f4f6ff", 17, 0, 7, 6);
    fill(ctx, "#8793b8", 16, 0, 1, 7);
    fill(ctx, "#8793b8", 16, 6, 8, 1);
  },
  draw: (g, blink) => {
    const hair = "#ffb427", hi = "#ffd868", sh = "#e0861a", skin = "#ffd9c4", ss = "#e8a890";
    rect(g, 4, 5, 16, 7, hair);
    rect(g, 3, 8, 4, 9, hair); rect(g, 17, 8, 4, 9, hair);
    pxs(g, sh, [[3, 16], [20, 16], [4, 17], [19, 17]]);
    sym(g, 4, 3, 2, 3, "#2c2c7e"); sym(g, 5, 2, 1, 1, "#2c2c7e");
    body(g, "#3c3c46", "#27272f");
    rect(g, 6, 18, 12, 2, "#2f2f38");
    face(g, skin, ss);
    rect(g, 9, 19, 6, 1, ss);
    // big eyes
    if (blink) {
      sym(g, 8, 12, 3, 1, LASH);
    } else {
      sym(g, 8, 10, 3, 1, LASH);
      sym(g, 8, 11, 3, 3, "#46d6ea");
      sym(g, 9, 13, 2, 1, "#ff9ab0");
      px(g, 8, 11, "#fff"); px(g, 15, 11, "#fff");
      px(g, 9, 12, "#1b3a5a"); px(g, 14, 12, "#1b3a5a");
    }
    sym(g, 7, 14, 2, 1, "#ff9aa0");
    pxs(g, "#b8605a", [[11, 15], [12, 15]]);
    // blunt bangs
    rect(g, 6, 7, 12, 3, hair);
    pxs(g, hair, [[6, 10], [7, 10], [16, 10], [17, 10], [6, 11], [17, 11]]);
    pxs(g, sh, [[8, 9], [11, 9], [15, 9], [10, 7], [13, 7]]);
    pxs(g, hi, [[8, 8], [12, 8], [14, 8], [9, 5], [15, 5], [5, 7], [19, 8]]);
    pxs(g, "#2b2b2f", [[9, 6], [10, 6], [11, 6]]);
  },
};

const nDrone: CharDef = {
  bg: (ctx, t) => {
    fill(ctx, "#16100e");
    fill(ctx, "#1f1511", 0, 8, W, 8);
    fill(ctx, "#e08a3a", 0, 4, 3, 4);
    fill(ctx, "#ffb060", 19, 12, 5, 2);
    fill(ctx, "#c0301c", 0, 18, 4, 5);
    if (t % 8 < 6) fill(ctx, "#ff7a20", 20, 5, 3, 1);
    fill(ctx, "#0a0706", 0, 22, W, 2);
  },
  draw: (g, blink) => {
    const hair = "#7a5a3a", hi = "#b08c5c", cream = "#efe6d8", crs = "#cdbba0";
    body(g, "#1b1414", "#0e0909");
    rect(g, 4, 17, 16, 3, "#5a3a20");
    pxs(g, "#5a3a20", [[4, 20], [6, 20], [18, 20], [20, 20], [5, 16], [7, 16], [17, 16], [19, 16]]);
    pxs(g, "#3a2410", [[6, 18], [9, 19], [14, 19], [17, 18]]);
    rect(g, 10, 18, 4, 3, "#f2efe8"); rect(g, 11, 21, 2, 1, "#f2efe8");
    rect(g, 17, 20, 4, 3, "#f0b020"); pxs(g, "#6a4a10", [[18, 21], [19, 21], [19, 22]]);
    // head
    rect(g, 6, 7, 12, 10, cream); rect(g, 7, 17, 10, 1, cream);
    rect(g, 7, 16, 10, 1, crs); rect(g, 6, 14, 12, 1, "#e0d4c0");
    rect(g, 6, 8, 12, 5, "#171010");
    const eyeCol = "#fff04a";
    if (blink) {
      sym(g, 7, 11, 4, 1, eyeCol);
    } else {
      sym(g, 7, 9, 4, 3, eyeCol);
      sym(g, 7, 9, 4, 1, "#d8b81e");
      px(g, 10, 9, "#171010"); px(g, 13, 9, "#171010");
      px(g, 10, 10, "#171010"); px(g, 13, 10, "#171010");
    }
    // cap + yellow lights
    rect(g, 5, 3, 14, 5, "#1a1414");
    pxs(g, "#f6e24a", [[6, 5], [7, 5], [9, 3], [10, 3], [13, 3], [14, 3], [16, 5], [17, 5], [11, 2], [12, 2]]);
    // hair swoops
    rect(g, 5, 7, 14, 2, hair);
    rect(g, 4, 8, 3, 7, hair); rect(g, 17, 8, 3, 7, hair);
    pxs(g, hair, [[3, 11], [3, 12], [20, 11], [20, 12], [4, 15], [19, 15]]);
    pxs(g, hi, [[7, 7], [10, 8], [14, 7], [17, 8], [4, 10], [19, 10]]);
    pxs(g, "#3a2810", [[8, 9], [15, 9]]);
  },
  fg: (ctx, t) => {
    twinkle(ctx, t, "#ffb060", [[1, 1], [22, 2], [21, 18]]);
  },
};

export const CHAR_DEFS: Record<string, CharDef> = {
  deku,
  silverWolf,
  huTao,
  neuvillette,
  teto,
  subaru,
  memcho,
  nDrone,
};

export function renderChar(ctx: Ctx, id: string, t = 0, blink = false) {
  const c = CHAR_DEFS[id];
  if (!c) return;
  c.bg(ctx, t);
  const g = mk();
  c.draw(g, blink, t);
  // outline pass
  const out: [number, number][] = [];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      if (g[y][x]) continue;
      if ((y > 0 && g[y - 1][x]) || (y < H - 1 && g[y + 1][x]) || (x > 0 && g[y][x - 1]) || (x < W - 1 && g[y][x + 1])) out.push([x, y]);
    }
  out.forEach(([x, y]) => (g[y][x] = OUT));
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const col = g[y][x];
      if (col) {
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  c.fg?.(ctx, t);
}
