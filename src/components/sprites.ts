export type Sprite = { rows: string[]; palette: Record<string, string> };

export const SPRITES = {
  heart: {
    rows: [
      ".RRR.RRR.",
      "RWRRRRRRR",
      "RWRRRRRRD",
      "RRRRRRRRD",
      ".RRRRRRD.",
      "..RRRRD..",
      "...RRD...",
      "....D....",
    ],
    palette: { R: "#ff4d7e", D: "#c21f55", W: "#ffc2d6" },
  },
  invader: {
    rows: [
      "..K.....K..",
      "...K...K...",
      "..KKKKKKK..",
      ".KK.KKK.KK.",
      "KKKKKKKKKKK",
      "K.KKKKKKK.K",
      "K.K.....K.K",
      "...KK.KK...",
    ],
    palette: { K: "#d6ff4f" },
  },
  gem: {
    rows: [
      "...LLL...",
      "..LCCCD..",
      ".LCCCCCD.",
      "LCCCCCCCD",
      ".DCCCCCD.",
      "..DCCCD..",
      "...DCD...",
      "....D....",
    ],
    palette: { L: "#c9fcff", C: "#6ce5e8", D: "#2fa3b8" },
  },
  coin: {
    rows: [
      "..OOOO..",
      ".OYYYYO.",
      "OYYWYYYO",
      "OYYWYOYO",
      "OYYWYOYO",
      "OYYYYYYO",
      ".OYYYYO.",
      "..OOOO..",
    ],
    palette: { O: "#e8a317", Y: "#ffe14d", W: "#fff7b0" },
  },
  spark: {
    rows: [
      "....Y....",
      "....Y....",
      "...YYY...",
      "YYYYWYYYY",
      "...YYY...",
      "....Y....",
      "....Y....",
    ],
    palette: { Y: "#d6ff4f", W: "#ffffff" },
  },
  controller: {
    rows: [
      ".KKKKKKKKKKKK.",
      "KPPPPPPPPPPPPK",
      "KPPKPPPPPPCPPK",
      "KPKKKPPPPCCCPK",
      "KPPKPPPPPPCPPK",
      "KPPPPPPPPPPPPK",
      "KPPPKKKKKKPPPK",
      ".KKK......KKK.",
    ],
    palette: { K: "#3a2f78", P: "#a68bff", C: "#d6ff4f" },
  },
  ghost: {
    rows: [
      "..KKKKKK..",
      ".KGGGGGGK.",
      "KGGGGGGGGK",
      "KGWWGGWWGK",
      "KGWKGGWKGK",
      "KGGGGGGGGK",
      "KGGGGGGGGK",
      "KGGGGGGGGK",
      "KGKGGGGKGK",
      "K.KK..KK.K",
    ],
    palette: { K: "#2a2150", G: "#6ce5e8", W: "#ffffff" },
  },
  cloud: {
    rows: [
      ".....WWW........",
      "...WWWWWWW..WW..",
      ".WWWWWWWWWWWWWW.",
      "WWWWWWWWWWWWWWWW",
      ".LLLLLLLLLLLLLL.",
    ],
    palette: { W: "#e9e2ff", L: "#a68bff" },
  },
  player: {
    rows: [
      "..HHHH..",
      ".HHHHHH.",
      ".HSSSSH.",
      ".SKSSKS.",
      ".SSSSSS.",
      "..LLLL..",
      ".LLLLLL.",
      ".LL..LL.",
      "..L..L..",
      ".KK..KK.",
    ],
    palette: { H: "#f0f3ff", S: "#ffd9c2", K: "#1a1433", L: "#d6ff4f" },
  },
} satisfies Record<string, Sprite>;

export type SpriteName = keyof typeof SPRITES;
