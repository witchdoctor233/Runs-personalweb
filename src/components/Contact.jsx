import Reveal from './Reveal'
import { useAsset } from './MediaAsset'
import { profile } from '../data/site'

export default function Contact() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  // 文件放进 public/works/profile/ 后自动出现
  const resumeOk = useAsset(profile.resumePdf)
  const qrOk = useAsset(profile.wechatQr)

  return (
    <section className="contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="contact__watermark" aria-hidden="true">
        {profile.name}
      </div>

      <div className="contact__inner">
        <div>
          <Reveal>
            <span className="sec-label">03 — Get in touch</span>
            <h2 className="contact__title">
              一起做点
              <br />
              <em>有意思</em>的
            </h2>
            <p className="contact__desc">
              找实习、聊片子，或者单纯想碰个新点子，随时来信——我回消息很快。
            </p>
            <a className="bigmail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="contact__panel">
            <h4>联系方式</h4>
            <div className="social">
              <a href={`tel:${profile.phone}`}>
                <span>电话</span>
                <span>{profile.phone}</span>
              </a>
            </div>

            {resumeOk === 'ok' && (
              <a
                className="resume-btn"
                href={profile.resumePdf}
                target="_blank"
                rel="noreferrer"
              >
                <span>下载简历 PDF</span>
                <span>↓</span>
              </a>
            )}

            {qrOk === 'ok' && (
              <div className="qr">
                <img src={profile.wechatQr} alt="微信二维码" />
                <small>
                  微信 {profile.wechat} · 扫码加我
                </small>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      <footer className="footer">
        <div className="footer__inner">
          <span>
            © {new Date().getFullYear()} {profile.name} · {profile.school} ·
            {profile.grade}
          </span>
          <button className="to-top" onClick={toTop}>
            Back to top
            <span>↑</span>
          </button>
        </div>
      </footer>
    </section>
  )
}
