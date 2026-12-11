import { useEffect, useRef } from "react";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { Cube3D } from "./Cube3D";
import { PixelArt } from "./PixelArt";
import { IsoBlocks, type IsoBlock } from "./IsoBlocks";
import { INSTAGRAM, TIKTOK } from "./Chrome";

function Player() {
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const jump = () =>
      inner.current?.animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-46px)" }, { transform: "translateY(0)" }],
        { duration: 520, easing: "steps(6, end)" },
      );
    window.addEventListener("harto:jump", jump);
    return () => window.removeEventListener("harto:jump", jump);
  }, []);
  return (
    <div className="scene-player">
      <div ref={inner}>
        <PixelArt name="player" px={5} />
      </div>
    </div>
  );
}

const TOWER: IsoBlock[] = [
  { x: 0, y: 1, h: 1.2, c: "#a68bff" },
  { x: 1, y: 0, h: 2.2, c: "#6ce5e8" },
  { x: 1, y: 1, h: 1.6, c: "#d6ff4f" },
  { x: 2, y: 1, h: 0.8, c: "#ff6b91" },
  { x: 0, y: 0, h: 0.6, c: "#8a73ee" },
];

export function Content() {
  return (
    <section className="content-section" id="content">
      <div className="shell">
        <Reveal className="section-heading content-heading">
          <div>
            <span className="section-index">02 / اختر الحكاية</span>
            <h2>
              وش <span>الحكاية؟</span>
            </h2>
          </div>
          <p>ثلاث بوابات… وكل وحدة توديك لأجواء وحكاية مختلفة.</p>
          <IsoBlocks blocks={TOWER} unit={26} className="heading-iso" />
        </Reveal>

        <div className="content-grid">
          <Reveal>
            <Tilt as="a" className="content-card card-gaming" href={TIKTOK} target="_blank" rel="noreferrer" max={9}>
              <div className="content-card-top">
                <span>CHAPTER_01</span>
                <span className="card-number">01</span>
              </div>
              <div className="art-clip pop">
                <div className="game-scene">
                  <div className="scene-sun" />
                  <PixelArt name="cloud" px={4} className="gs-cloud c1" />
                  <PixelArt name="cloud" px={3} className="gs-cloud c2" />
                  <div className="scene-mountain mountain-a" />
                  <div className="scene-mountain mountain-b" />
                  <PixelArt name="spark" px={3} className="scene-star star-a" />
                  <PixelArt name="spark" px={2} className="scene-star star-b" />
                  <PixelArt name="coin" px={3} className="gs-coin k1" />
                  <PixelArt name="coin" px={3} className="gs-coin k2" />
                  <PixelArt name="coin" px={3} className="gs-coin k3" />
                  <PixelArt name="ghost" px={4} className="gs-ghost" />
                  <div className="scene-ground" />
                  <Player />
                </div>
              </div>
              <div className="content-info">
                <div>
                  <span className="content-tag">STORY_01</span>
                  <h3>قصص غامضة</h3>
                  <p>حكايات تاخذك لأماكن وأحداث مو متوقعة.</p>
                </div>
                <span className="card-enter">↗</span>
              </div>
            </Tilt>
          </Reveal>

          <Reveal delay={120}>
            <Tilt as="a" className="content-card card-chaos" href={INSTAGRAM} target="_blank" rel="noreferrer" max={9}>
              <div className="content-card-top">
                <span>CHAPTER_02</span>
                <span className="card-number">02</span>
              </div>
              <div className="art-clip pop">
                <div className="chaos-art">
                  <div className="chaos-noise" />
                  <div className="chaos-speech">
                    وش اللي
                    <br />
                    صار؟!
                  </div>
                  <PixelArt name="invader" px={7} className="chaos-invader" />
                  <PixelArt name="heart" px={4} className="chaos-heart" />
                  <div className="chaos-shape shape-a">✹</div>
                  <div className="chaos-shape shape-b">!</div>
                  <div className="chaos-shape shape-c">?</div>
                  <PixelArt name="spark" px={3} className="chaos-spark" />
                </div>
              </div>
              <div className="content-info">
                <div>
                  <span className="content-tag">STORY_02</span>
                  <h3>حكايات عجيبة</h3>
                  <p>قصص غريبة بتخليك تسأل: وش صار بعدها؟</p>
                </div>
                <span className="card-enter">↗</span>
              </div>
            </Tilt>
          </Reveal>

          <Reveal delay={240}>
            <Tilt as="a" className="content-card card-challenge" href={TIKTOK} target="_blank" rel="noreferrer" max={9}>
              <div className="content-card-top">
                <span>CHAPTER_03</span>
                <span className="card-number">03</span>
              </div>
              <div className="art-clip pop">
                <div className="challenge-art">
                  <div className="ring-3d">
                    <i className="ring ring-a" />
                    <i className="ring ring-b" />
                    <i className="ring ring-c" />
                  </div>
                  <Cube3D size={84} faces={["?", "!", "?", "✦", "?", "H"]} mode="tumble" duration={11} className="challenge-cube" />
                  <PixelArt name="gem" px={4} className="ch-gem g1" />
                  <PixelArt name="gem" px={3} className="ch-gem g2" />
                  <PixelArt name="controller" px={3} className="ch-pad" />
                  <div className="challenge-label">
                    STORY
                    <br />
                    UNLOCKED
                  </div>
                </div>
              </div>
              <div className="content-info">
                <div>
                  <span className="content-tag">STORY_03</span>
                  <h3>عوالم خيالية</h3>
                  <p>ادخل أجواء حكايات مرسومة بروح البكسل.</p>
                </div>
                <span className="card-enter">↗</span>
              </div>
            </Tilt>
          </Reveal>
        </div>

        <div className="content-footer">
          <span>
            <i className="online-dot" /> حكايات جديدة دايم
          </span>
          <a href={TIKTOK} target="_blank" rel="noreferrer">
            اسمع كل الحكايات <b>↗</b>
          </a>
        </div>
      </div>
    </section>
  );
}
