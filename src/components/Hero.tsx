import { useRef, useState } from "react";
import { Scene3D } from "./Scene3D";
import { PixelArt } from "./PixelArt";
import { Cube3D } from "./Cube3D";
import { Tilt } from "./Tilt";
import { TIKTOK } from "./Chrome";
import portrait from "../assets/harto-portrait.png";

function SystemCard() {
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(87);
  const raf = useRef(0);

  const click = () => {
    if (loading) return;
    if (loaded) {
      setLoaded(false);
      setProgress(87);
      return;
    }
    setLoading(true);
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(100, 87 + Math.round(((now - start) / 900) * 13));
      setProgress(p);
      if (p < 100) {
        raf.current = requestAnimationFrame(step);
      } else {
        setLoading(false);
        setLoaded(true);
        window.dispatchEvent(new CustomEvent("harto:burst", { detail: { n: 30 } }));
      }
    };
    raf.current = requestAnimationFrame(step);
  };

  const status = loading ? "RECONNECTING" : loaded ? "SIGNAL FOUND" : "OUT OF RANGE";
  const label = loading ? "جارٍ استعادة الإشارة..." : loaded ? "اكتمل تحميل الشخصية ✓" : "جارٍ تحميل الشخصية...";

  return (
    <div className={`system-card ${loading ? "is-loading" : ""} ${loaded ? "is-loaded" : ""}`} aria-live="polite">
      <div className="system-card-head">
        <span>
          <i /> CHARACTER.SYS
        </span>
        <span className="system-status">{status}</span>
      </div>
      <p>كيان رقمي خارج النطاق</p>
      <div className="loading-row">
        <span className="loading-label">{label}</span>
        <b className="loading-value">{progress}%</b>
      </div>
      <div className="loading-track">
        <i style={{ width: `${progress}%` }} />
      </div>
      <button className="system-error" type="button" onClick={click} disabled={loading}>
        {loaded ? "“SYSTEM OK: الحكاية بدأت.”" : "“SYSTEM ERROR: الواقع ممل.”"} <span>⟳</span>
      </button>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero shell" id="top-hero">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="pixel-star">✦</span> حكاية جديدة من HARTO <span className="eyebrow-line" />
          <span className="eyebrow-live">LIVE</span>
        </div>
        <p className="intro">
          <span className="intro-code">⌗ PLAYER_808 //</span> مجرد بكسل ضايع داخل النظام.
        </p>
        <h1>
          الواقع
          <br />
          <span className="harto-word glitch" data-text="ممل">
            ممل
            <span className="title-spark">✳</span>
          </span>
        </h1>
        <SystemCard />
        <p className="hero-desc">
          أنا هارتو — راوي قصص طالع من بين البكسلات. آخذك مع كل حكاية لعالمها، والمونتاج يكمّل الصورة. <b>وش السالفة؟</b>
        </p>
        <div className="hero-actions">
          <a className="button button-primary pxcut" href={TIKTOK} target="_blank" rel="noreferrer">
            <span className="button-icon">▶</span> ادخل العالم <span className="button-arrow">↗</span>
          </a>
          <a className="button button-ghost pxcut" href="#content">
            <span className="play-outline">▷</span> شف المراحل
          </a>
        </div>
        <div className="hero-footnote">
          <span className="keycap">SPACE</span> اضغط وخلّ الحكاية تبدأ <span className="footnote-line" />
          <span className="footnote-code">LVL. 01 / 99</span>
        </div>
      </div>

      <div className="hero-art" aria-label="شخصية Harto في عالم الحكايات">
        <div className="scene-wrap">
          <Scene3D variant="hero" />
        </div>
        <div className="art-halo" />
        <PixelArt name="cloud" px={5} className="fsprite cloud-a" />
        <PixelArt name="cloud" px={3} className="fsprite cloud-b" />
        <PixelArt name="spark" px={4} className="fsprite spark-a" />
        <PixelArt name="spark" px={3} className="fsprite spark-b" />
        <PixelArt name="spark" px={2} className="fsprite spark-c" />

        <div className="art-label">
          <span className="label-dot" /> PLAYER_808 <span>● ONLINE</span>
        </div>

        <Tilt className="portrait-tilt" max={13}>
          <div className="portrait-frame">
            <div className="portrait-top">
              <span>HRT-888</span>
              <span>✦</span>
              <span>00:88</span>
            </div>
            <img src={portrait} alt="رسم أنمي لشخصية تحمل يد تحكم" draggable={false} />
            <div className="scan-sweep" />
            <div className="portrait-bottom">
              <span>HARTO.exe</span>
              <span>◈ 100%</span>
            </div>
          </div>
          <i className="bracket br-tl" />
          <i className="bracket br-tr" />
          <i className="bracket br-bl" />
          <i className="bracket br-br" />

          <div className="floating-chip chip-left pop">
            <PixelArt name="spark" px={3} />
            <b>
              NEW
              <br />
              LEVEL!
            </b>
          </div>
          <div className="floating-chip chip-right pop">
            <PixelArt name="gem" px={3} />
            <b>
              PIXEL
              <br />
              POWER
            </b>
          </div>
          <div className="signal-badge pop-2" aria-hidden="true">
            GLITCH
            <br />
            <b>MODE</b>
          </div>
          <Cube3D
            className="hero-cube pop-2"
            size={78}
            faces={["8", "0", "8", "H", "✦", "▶"]}
            mode="tumble"
            duration={16}
            onClick={() => window.dispatchEvent(new CustomEvent("harto:burst", { detail: { n: 40 } }))}
          />
        </Tilt>

        <div className="art-coords">
          SIGNAL: LOST <i>◆</i> SECTOR 808
        </div>
      </div>

      <div className="hero-bottom">
        <span>⬇ انزل تحت</span>
        <span className="bottom-center">
          HARTO’S ARCADE <i>✦</i> EST. 2024
        </span>
        <span>
          SCROLL TO PLAY <b>↓</b>
        </span>
      </div>
    </section>
  );
}
