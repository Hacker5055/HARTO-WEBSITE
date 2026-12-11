import { Reveal } from "./Reveal";
import { Scene3D } from "./Scene3D";
import { IsoBlocks, type IsoBlock } from "./IsoBlocks";
import { PixelArt } from "./PixelArt";
import { INSTAGRAM, TIKTOK } from "./Chrome";

const LEFT: IsoBlock[] = [
  { x: 0, y: 0, h: 1, c: "#6a58c8" },
  { x: 1, y: 0, h: 2, c: "#a68bff" },
  { x: 0, y: 1, h: 1.5, c: "#6ce5e8" },
  { x: 1, y: 1, h: 0.7, c: "#d6ff4f" },
];
const RIGHT: IsoBlock[] = [
  { x: 0, y: 0, h: 0.8, c: "#ff6b91" },
  { x: 1, y: 0, h: 1.6, c: "#d6ff4f" },
  { x: 2, y: 0, h: 2.4, c: "#6ce5e8" },
];

export function Join() {
  return (
    <section className="join-section shell" id="join">
      <Reveal>
        <div className="join-panel">
          <div className="join-copy">
            <span className="section-index">04 / نكمل الحكاية؟</span>
            <h2>
              مكانك <span>محجوز</span>
              <br />
              في الفريق.
            </h2>
            <p>تابعني وخلك قريب من الحكاية الجاية — كل قصة لها عالمها الخاص.</p>
            <div className="join-actions">
              <a className="button button-primary pxcut" href={INSTAGRAM} target="_blank" rel="noreferrer">
                <span className="social-icon">◎</span> INSTAGRAM <span className="button-arrow">↗</span>
              </a>
              <a className="button button-light pxcut" href={TIKTOK} target="_blank" rel="noreferrer">
                <span className="social-icon">♪</span> TIKTOK <span className="button-arrow">↗</span>
              </a>
            </div>
            <div className="join-fineprint">
              <span>▶ CONTINUE?</span>
              <span>ENTER THE STORY</span>
              <span>
                YES <b>✓</b>
              </span>
            </div>
          </div>

          <div className="join-3d">
            <Scene3D variant="join" />
            <div className="insert-coin">
              <PixelArt name="coin" px={3} /> INSERT COIN
            </div>
          </div>

          <IsoBlocks blocks={LEFT} unit={26} className="join-iso iso-l" />
          <IsoBlocks blocks={RIGHT} unit={26} className="join-iso iso-r" />
        </div>
      </Reveal>
    </section>
  );
}
