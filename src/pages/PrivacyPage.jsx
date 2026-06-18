import { useLang } from '../i18n/LanguageContext'
import './LegalPage.css'
import heroBg from '../assets/hero-bg.webp'

export default function PrivacyPage() {
  const { t } = useLang()
  const sections = t('privacy.sections')

  return (
    <div className="legal-page">
      <div className="legal-hero" data-dark-hero style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="legal-hero-overlay" />
        <div className="legal-hero-inner">
          <div className="legal-badge">
            <span className="legal-dot" />
            {t('privacy.badge')}
          </div>
          <h1 className="legal-title">{t('privacy.heading')}</h1>
          <p className="legal-updated">{t('privacy.updated')}</p>
        </div>
      </div>

      <div className="legal-main">
        <div className="legal-inner">
          {Array.isArray(sections) && sections.map((sec, i) => (
            <div key={i} className="legal-section">
              <div className="legal-section-number">{i + 1}</div>
              <h2 className="legal-section-heading">{sec.heading}</h2>
              <p className="legal-section-body">{sec.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
