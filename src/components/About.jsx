import Reveal from './Reveal'
import { contactRows, profile } from '../data/site'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <Reveal className="sec-head">
          <div className="sec-head__left">
            <span className="sec-label">02 — Profile</span>
            <h2 className="sec-title">作品之外</h2>
          </div>
          <p className="sec-note">
            不写简历套话，聊点我平时怎么看、怎么做东西。
          </p>
        </Reveal>

        <div className="about__grid">
          <Reveal className="portrait-card">
            <div className="portrait">
              <span className="portrait__badge">2028 Grad</span>
              <img src="/media/hero-runs.png" alt={`${profile.name} 肖像`} />
              <div className="portrait__cap">
                <h3>{profile.name}</h3>
                <p>
                  {profile.school} · {profile.grade}
                </p>
              </div>
            </div>

            <div className="contact-list">
              {contactRows.map((r) =>
                r.href ? (
                  <a key={r.label} href={r.href}>
                    <span>{r.label}</span>
                    <span>{r.value}</span>
                  </a>
                ) : (
                  <div key={r.label}>
                    <span>{r.label}</span>
                    <span>{r.value}</span>
                  </div>
                ),
              )}
            </div>
          </Reveal>

          <div className="about__main">
            <Reveal>
              <p className="about__lead">
                我是<strong>{profile.name}</strong>，也叫润舒，
                <b>想做点真有人看的、有意思的东西。</b>
              </p>
              <p className="about__lead">
                我不太信关在屋里硬憋出来的「大词」。比起漂亮的行业黑话，我更着迷人在具体生活里露出来的那点真反应——比如喝到位了才敢往外冒的心里话，熬到半夜舍不得关手机的拧巴，或者两代人明明互相关心却总把天聊死的瞬间。
              </p>
              <p className="about__lead">
                把这些小褶皱抓住了，拍成一支不靠旁白也能看懂的片子，或者变成操场上真能拉来一千人一起疯的水枪大战。点子从纸上跳进现实那一刻的响动，是我最想一直干下去的事。
              </p>
            </Reveal>
            <Reveal delay={80}>
              <div className="about-notes">
                <div className="about-notes__row">
                  <span>01 / 少说教，给画面</span>
                  <div><h3>《尚有余时》与几支短片</h3><p>能用镜头、光影和一句眼神讲明白的事，就别靠旁白硬塞道理。</p></div>
                </div>
                <div className="about-notes__row">
                  <span>02 / 别自嗨，去现场</span>
                  <div><h3>把「无畏」做成水枪大战</h3><p>方案在 PPT 里写得再热闹也不算完，把人拉到操场上真玩起来才算数。</p></div>
                </div>
                <div className="about-notes__row">
                  <span>03 / 当嘴替，不当老师</span>
                  <div><h3>从「八个字」到「我不干了！」</h3><p>没人爱听品牌上课。替大家把憋在心里的话痛快喊出来，人自然会回头看你。</p></div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
