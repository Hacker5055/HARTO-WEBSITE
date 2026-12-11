import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { Cube3D } from "./Cube3D";
import { PixelArt } from "./PixelArt";
import { IsoBlocks, type IsoBlock } from "./IsoBlocks";
import portrait from "../assets/harto-portrait.png";

const STAIRS: IsoBlock[] = [
  { x: 0, y: 0, h: 1, c: "#6a58c8" },
  { x: 1, y: 0, h: 1.8, c: "#8a73ee" },
  { x: 2, y: 0, h: 2.6, c: "#a68bff" },
  { x: 3, y: 0, h: 3.4, c: "#6ce5e8" },
  { x: 4, y: 0, h: 4.4, c: "#d6ff4f" },
];

export function World() {
  return (
    <section className="world-section shell" id="world">
      <Reveal className="section-heading">
        <div>
          <span className="section-index">01 / الكيان</span>
          <h2>
            مين <span>HARTO</span>؟
          </h2>
        </div>
        <p>مو مجرد بكسل ضايع… أنا راوي حكايات خارج النطاق، وكل قصة لها عالمها.</p>
      </Reveal>

      <div className="world-grid">
        <Reveal>
          <Tilt className="world-card identity-card" max={7}>
            <div className="card-topline">
              <span>PLAYER_808 / PROFILE</span>
              <span className="tiny-live">● ACTIVE</span>
            </div>
            <div className="identity-body">
              <div className="pixel-avatar pop">
                <img src={portrait} alt="هارتو" className="pixel-avatar-img" />
                <PixelArt name="spark" px={3} className="avatar-spark" />
              </div>
              <div>
                <span className="small-label">LOST PIXEL DETECTED</span>
                <h3>
                  هارتو <span>™</span>
                </h3>
                <p>راوي قصص • كيان رقمي • خارج النطاق</p>
              </div>
            </div>
            <div className="xp-line">
              <span>XP</span>
              <div>
                <i />
              </div>
              <b>88 / 100</b>
            </div>
            <div className="identity-stats">
              <div>
                <small>الطاقة</small>
                <strong>∞</strong>
              </div>
              <div>
                <small>المود</small>
                <strong>ON</strong>
              </div>
              <div>
                <small>المرحلة</small>
                <strong>01</strong>
              </div>
            </div>
            <div className="inventory">
              {(["heart", "heart", "heart", "coin", "gem", "controller"] as const).map((n, i) => (
                <span key={i} className="slot">
                  <PixelArt name={n} px={n === "controller" ? 2 : 3} />
                </span>
              ))}
            </div>
            <i className="corner corner-a" />
            <i className="corner corner-b" />
          </Tilt>
        </Reveal>

        <Reveal delay={120}>
          <Tilt className="world-card about-card" max={7}>
            <span className="card-kicker">
              WELCOME TO MY WORLD <i>✧</i>
            </span>
            <h3>
              كل يوم
              <br />
              <em>حكاية</em> جديدة.
            </h3>
            <p>أحكي لكم قصص تاخذكم لأجوائها، والمونتاج يحوّل كل حكاية لعالم بكسلي تعيشون تفاصيله.</p>
            <a href="#content" className="text-link">
              شف وش فيه <span>↙</span>
            </a>
            <Cube3D className="about-cube pop-2" size={92} faces={["H", "A", "R", "T", "O", "✦"]} mode="spin" duration={12} />
            <div className="dot-field" />
          </Tilt>
        </Reveal>

        <Reveal delay={240}>
          <Tilt className="world-card stat-card" max={7}>
            <span className="stat-glyph">▧</span>
            <span className="small-label">STORY MODE</span>
            <strong>
              100<span>%</span>
            </strong>
            <p>
              حكايات
              <br />
              بدون حدود
            </p>
            <IsoBlocks blocks={STAIRS} unit={30} className="stat-iso" />
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
