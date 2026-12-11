import { useState } from "react";
import { PixelArt } from "./PixelArt";
import type { SpriteName } from "./sprites";

export const TIKTOK = "https://www.tiktok.com/@harto_88";
export const INSTAGRAM = "https://www.instagram.com/harto_888";

export function Topbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Harto الصفحة الرئيسية">
        <span className="brand-mark">H</span>
        <span>
          HAR<span className="brand-accent">TO</span>
          <small>PLAYER_808</small>
        </span>
      </a>
      <nav className={`main-nav ${open ? "open" : ""}`} aria-label="التنقل الرئيسي">
        {[
          ["#world", "العالم"],
          ["#content", "المحتوى"],
          ["#top8", "توب 8"],
          ["#join", "التواصل"],
        ].map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <a className="nav-cta" href="#join">
        <span className="online-dot" /> ادخل عالم القصص <span className="arrow">↗</span>
      </a>
      <button
        className="menu-toggle"
        aria-label="فتح القائمة"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}

const ITEMS: { t: string; s?: SpriteName }[] = [
  { t: "HARTO ARCADE", s: "spark" },
  { t: "STORIES • PIXELS • REPEAT", s: "invader" },
  { t: "المتعة على أعلى مستوى", s: "heart" },
  { t: "PLAYER_808 ONLINE", s: "gem" },
  { t: "الواقع ممل", s: "coin" },
  { t: "INSERT COIN", s: "ghost" },
];

function TickerRow({ reverse = false, tone }: { reverse?: boolean; tone: "lime" | "purple" }) {
  const seq = [...ITEMS, ...ITEMS];
  return (
    <div className={`ticker ticker-${tone}`} aria-hidden="true">
      <div className={`ticker-track ${reverse ? "rev" : ""}`}>
        {[0, 1].map((k) => (
          <div className="ticker-half" key={k}>
            {seq.map((it, i) => (
              <span className="ticker-item" key={i}>
                {it.t}
                {it.s && <PixelArt name={it.s} px={3} />}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Tickers() {
  return (
    <div className="ticker-stack" aria-label="عالم Harto">
      <TickerRow tone="purple" reverse />
      <TickerRow tone="lime" />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer shell">
      <a className="brand footer-brand" href="#top">
        <span className="brand-mark">H</span>
        <span>
          HARTO<small>PLAYER_808</small>
        </span>
      </a>
      <p>
        صنع بواسطة{" "}
        <a className="creator-link" href="https://mr-tivix.ai.studio/#about" target="_blank" rel="noreferrer">
          MR TIVIX
        </a>
      </p>
      <a className="back-top" href="#top">
        BACK TO TOP ↑
      </a>
      <span className="copyright">© 2026 HARTO ARCADE</span>
    </footer>
  );
}
