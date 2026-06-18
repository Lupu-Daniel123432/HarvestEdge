import { useLang } from '../i18n/LanguageContext'
import './WhyChooseUs.css'

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="10" fill="#f0fae6"/>
      <path d="M5.5 10.5L8.5 13.5L14.5 7" stroke="#6DC731" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export default function WhyChooseUs() {
  const { t } = useLang()
  const items = t('why.items')

  return (
    <section className="why-choose">
      <div className="why-inner">
        <div className="why-left">
          <div className="why-badge">
            <span className="why-dot" />
            {t('why.badge')}
          </div>
          <h2 className="why-title">{t('why.heading')}</h2>
          <ul className="why-list">
            {items.map((r, i) => (
              <li key={i} className="why-item">
                <CheckIcon />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="why-right">
          <div className="why-card">
            <div className="why-card-accent" />
            <p className="why-card-number">{t('why.statValue')}</p>
            <p className="why-card-label">{t('why.statDesc')}</p>
            <div className="why-card-divider" />
            <p className="why-card-note">{t('why.quote')}</p>
            <p className="why-card-author">{t('why.quoteBy')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
