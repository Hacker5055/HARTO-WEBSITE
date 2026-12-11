import { useEffect, useRef, useState } from "react";
import { PixelBackground } from "./components/PixelBackground";
import { PixelFX } from "./components/PixelFX";
import { Tickers, Footer } from "./components/Chrome";
import { Hero } from "./components/Hero";
import { World } from "./components/World";
import { Content } from "./components/Content";
import { Top8 } from "./components/Top8";
import { Join } from "./components/Join";

export default function App() {
  const [toast, setToast] = useState("");
  const [show, setShow] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const ping = () => {
      window.dispatchEvent(new CustomEvent("harto:jump"));
      window.dispatchEvent(
        new CustomEvent("harto:burst", { detail: { x: window.innerWidth / 2, y: window.innerHeight * 0.55, n: 60 } }),
      );
      setToast("STORY UNLOCKED! +1 CHAPTER");
      setShow(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setShow(false), 1500);
    };
    const onKey = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName ?? "";
      if (e.code === "Space" && !["A", "BUTTON", "INPUT", "TEXTAREA"].includes(tag)) {
        e.preventDefault();
        ping();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(timer.current);
    };
  }, []);

  return (
    <>
      <PixelBackground />
      <div className="scanlines" aria-hidden="true" />
      <main id="top" className="page">
        <Hero />
        <Tickers />
        <World />
        <Content />
        <Top8 />
        <Join />
      </main>
      <Footer />
      <PixelFX />
      <div className={`toast ${show ? "show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
