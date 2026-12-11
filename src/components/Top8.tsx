import { useCallback, useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { PixelPhoto } from "./PixelPhoto";
import dekuImg from "../assets/chars/deku.jpg";
import silverImg from "../assets/chars/silverwolf.jpg";
import hutaoImg from "../assets/chars/hutao.jpg";
import mityaImg from "../assets/chars/mitya.jpg";
import tetoImg from "../assets/chars/teto.jpg";
import subaruImg from "../assets/chars/subaru.jpg";
import memImg from "../assets/chars/mem.jpg";
import nImg from "../assets/chars/n.jpg";

type Fav = {
  id: string;
  img: string;
  name: string;
  ar: string;
  work: string;
  workAr: string;
  role: string;
  quote: string;
  accent: string;
  stats: [number, number, number, number];
};

const FAVS: Fav[] = [
  { id: "deku", img: dekuImg, name: "DEKU", ar: "إيزوكو ميدوريا (ديكو)", work: "My Hero Academia", workAr: "ماي هيرو أكاديميا", role: "HERO", quote: "الأبطال ما يستسلمون… حتى لو انكسرت عظامهم.", accent: "#4dffd2", stats: [10, 8, 9, 10] },
  { id: "silverWolf", img: silverImg, name: "SILVER WOLF", ar: "سيلفر وولف", work: "Honkai: Star Rail", workAr: "هونكاي: ستار ريل", role: "HACKER", quote: "اللعبة حلوة… بس أنا اللي أغيّر القوانين.", accent: "#8c7bff", stats: [9, 10, 8, 10] },
  { id: "huTao", img: hutaoImg, name: "HU TAO", ar: "هو تاو", work: "Genshin Impact", workAr: "جينشن إمباكت", role: "DIRECTOR", quote: "الموت؟ لا تخاف… خلنا نضحك شوي!", accent: "#ff5a4a", stats: [10, 10, 8, 10] },
  { id: "neuvillette", img: mityaImg, name: "MITYA", ar: "ميتيا", work: "Genshin Impact", workAr: "جينشن إمباكت", role: "MYSTIC", quote: "الهدوء… أحياناً أقوى من الصراخ.", accent: "#9ba6e6", stats: [9, 9, 10, 8] },
  { id: "teto", img: tetoImg, name: "KASANE TETO", ar: "كاساني تيتو", work: "Synthesizer V", workAr: "سينثسايزر في", role: "DRILL QUEEN", quote: "تيتووو! جاهزة للغنا والفوضى!", accent: "#ff3b3b", stats: [8, 10, 7, 10] },
  { id: "subaru", img: subaruImg, name: "SUBARU NATSUKI", ar: "سوبارو ناتسوكي", work: "Re:Zero", workAr: "ري:زيرو", role: "RETURNER", quote: "أرجع من الموت… عشان أنقذكم.", accent: "#c9b8ff", stats: [9, 7, 8, 10] },
  { id: "memcho", img: memImg, name: "MEM-CHO", ar: "ميم تشو", work: "Oshi no Ko", workAr: "أوشي نو كو", role: "STREAMER", quote: "مو كل شي لازم يكون جاد.", accent: "#ffb427", stats: [8, 9, 6, 10] },
  { id: "nDrone", img: nImg, name: "N", ar: "إن (Serial Designation N)", work: "Murder Drones", workAr: "مردر درونز", role: "WORKER DRONE", quote: "أنا بس أبغى أكون لطيف…", accent: "#ffe94a", stats: [8, 8, 7, 10] },
];

const STAT_LABELS = ["LOVE", "STYLE", "POWER", "VIBE"];
const AUTO_MS = 5200;

function Crown({ className = "" }: { className?: string }) {
  const rows = ["x.x.x.x", "xxxxxxx", "xxxxxxx", ".xxxxx."];
  return (
    <svg className={className} viewBox="0 0 7 4" width="35" height="20" shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((r, y) =>
        [...r].map((c, x) => (c === "x" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={y === 3 ? "#d9902b" : y === 0 ? "#fff2a8" : "#ffd54a"} /> : null)),
      )}
      <rect x="3" y="1" width="1" height="1" fill="#ff5a7a" />
    </svg>
  );
}

function Portrait({ f, crown }: { f: Fav; crown: boolean }) {
  const [real, setReal] = useState(false);
  return (
    <div className="t8-portrait-wrap">
      <div className="t8-portrait">
        {crown && <Crown className="t8-crown" />}
        <PixelPhoto src={f.img} label={f.name} res={64} reveal={real} className="t8-portrait-cv" />
        <span className="t8-br t8-br-a" />
        <span className="t8-br t8-br-b" />
        <span className="t8-br t8-br-c" />
        <span className="t8-br t8-br-d" />
      </div>
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i} className="t8-spark" style={{ "--i": i } as CSSProperties} />
      ))}
      <button type="button" className={`t8-real ${real ? "on" : ""}`} onClick={() => setReal((v) => !v)} aria-pressed={real}>
        {real ? "▦ PIXEL" : "◉ REAL"}
      </button>
    </div>
  );
}

export function Top8() {
  const [sel, setSel] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPicked, setUserPicked] = useState(false);
  const f = FAVS[sel];

  const burstAt = (x: number, y: number, n = 36) => window.dispatchEvent(new CustomEvent("harto:burst", { detail: { x, y, n } }));

  const go = useCallback((i: number) => setSel(((i % FAVS.length) + FAVS.length) % FAVS.length), []);

  useEffect(() => {
    if (paused || userPicked) return;
    const id = window.setTimeout(() => go(sel + 1), AUTO_MS);
    return () => window.clearTimeout(id);
  }, [sel, paused, userPicked, go]);

  const pick = (i: number, e?: React.MouseEvent) => {
    setUserPicked(true);
    go(i);
    const r = (e?.currentTarget as HTMLElement | undefined)?.getBoundingClientRect();
    if (r) burstAt(r.left + r.width / 2, r.top + r.height / 2, i === 0 ? 70 : 36);
  };

  const accent = { "--ac": f.accent } as CSSProperties;

  return (
    <section className="t8-section shell" id="top8">
      <Reveal className="section-heading">
        <div>
          <span className="section-index">03 / المفضلين</span>
          <h2>
            TOP <span className="t8-eight">8</span>
          </h2>
        </div>
        <p>أكثر 8 شخصيات أحبها — اضغط على أي واحد وشوف كرته تنفتح.</p>
      </Reveal>

      <Reveal>
        <div className="t8-stage" style={accent} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
          <div className="t8-titlebar">
            <span className="t8-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="t8-file">
              PLAYER_{String(sel + 1).padStart(2, "0")}.exe <b className="t8-blink">▮</b>
            </span>
            <span className="t8-count">
              {sel + 1}/8
            </span>
          </div>

          <div className="t8-body" key={f.id}>
            <Portrait f={f} crown={sel === 0} />

            <div className="t8-info">
              <div className="t8-rankline">
                <span className="t8-rank">#{String(sel + 1).padStart(2, "0")}</span>
                <span className="t8-role">{f.role}</span>
              </div>
              <h3 className="t8-name">
                <span className="t8-type" style={{ "--ch": f.name.length } as CSSProperties}>
                  {f.name}
                </span>
              </h3>
              <div className="t8-ar">{f.ar}</div>
              <div className="t8-work">
                <span className="t8-from">FROM</span>
                <span className="t8-work-en">{f.work}</span>
                <span className="t8-work-ar">{f.workAr}</span>
              </div>

              <div className="t8-stats">
                {f.stats.map((v, si) => (
                  <div className="t8-stat" key={si}>
                    <span>{STAT_LABELS[si]}</span>
                    <div className="t8-segs">
                      {Array.from({ length: 10 }, (_, k) => (
                        <i key={k} className={k < v ? "on" : ""} style={{ animationDelay: `${si * 90 + k * 55}ms` }} />
                      ))}
                    </div>
                    <b>{v}/10</b>
                  </div>
                ))}
              </div>

              <p className="t8-quote">“{f.quote}”</p>
            </div>
          </div>

          <div className="t8-controls">
            <button type="button" className="t8-nav" onClick={() => pick(sel - 1)} aria-label="السابق">
              ▶ PREV
            </button>
            <div className={`t8-timer ${paused || userPicked ? "stop" : ""}`} aria-hidden="true">
              <i key={`${sel}-${userPicked}`} style={{ animationDuration: `${AUTO_MS}ms` }} />
            </div>
            <button type="button" className="t8-nav" onClick={() => pick(sel + 1)} aria-label="التالي">
              NEXT ◀
            </button>
          </div>
        </div>
      </Reveal>

      <div className="t8-grid" role="list">
        {FAVS.map((c, i) => (
          <Reveal key={c.id} delay={i * 80} className="t8-cell">
            <Tilt
              as="button"
              max={12}
              type="button"
              role="listitem"
              className={`t8-card ${i === sel ? "active" : ""} ${i === 0 ? "gold" : ""}`}
              style={{ "--ac": c.accent } as CSSProperties}
              onClick={(e: React.MouseEvent) => pick(i, e)}
              aria-pressed={i === sel}
            >
              <span className="t8-card-rank">#{i + 1}</span>
              {i === 0 && <Crown className="t8-card-crown" />}
              <div className="t8-card-art pop">
                <PixelPhoto src={c.img} label={c.name} res={40} />
              </div>
              <div className="t8-card-name">{c.name}</div>
              <div className="t8-card-work">{c.workAr}</div>
              <span className="t8-card-pick">{i === sel ? "▶ NOW" : "SELECT"}</span>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
