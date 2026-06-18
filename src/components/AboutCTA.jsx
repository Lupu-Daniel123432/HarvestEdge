import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import './AboutCTA.css'
import ctaBg from '../assets/cta-bg.webp'

export default function AboutCTA() {
  const { t } = useLang()
  return (
    <section className="acta-section" style={{ backgroundImage: `url(${ctaBg})` }}>
      <div className="acta-inner">
        <div className="acta-badge">
          <span className="acta-dot" />
          {t('aboutCta.badge')}
        </div>
        <h2 className="acta-title">{t('aboutCta.heading')}</h2>
        <p className="acta-desc">{t('aboutCta.sub')}</p>
        <Link to="/contact" className="acta-btn">{t('aboutCta.btn')}</Link>
      </div>
    </section>
  )
}
