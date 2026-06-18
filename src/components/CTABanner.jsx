import { useLang } from '../i18n/LanguageContext'
import './CTABanner.css'
import ctaBg from '../assets/cta-bg.webp'

export default function CTABanner() {
  const { t } = useLang()
  return (
    <section className="cta" style={{ backgroundImage: `url(${ctaBg})` }}>
      <div className="cta-content">
        <div className="cta-badge">
          <span className="cta-dot"></span>
          {t('cta.badge')}
        </div>
        <h2 className="cta-heading">{t('cta.heading')}</h2>
        <button className="cta-btn">{t('cta.btn')}</button>
      </div>
    </section>
  )
}
