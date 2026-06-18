import { useLang } from '../i18n/LanguageContext'
import './MissionValues.css'

const icons = [
  <svg viewBox="0 0 40 40" fill="none" key="mission"><circle cx="20" cy="20" r="8" stroke="#6DC731" strokeWidth="2.5"/><circle cx="20" cy="20" r="14" stroke="#6DC731" strokeWidth="2" strokeDasharray="4 3"/><line x1="20" y1="2" x2="20" y2="8" stroke="#6DC731" strokeWidth="2.5" strokeLinecap="round"/><line x1="20" y1="32" x2="20" y2="38" stroke="#6DC731" strokeWidth="2.5" strokeLinecap="round"/><line x1="2" y1="20" x2="8" y2="20" stroke="#6DC731" strokeWidth="2.5" strokeLinecap="round"/><line x1="32" y1="20" x2="38" y2="20" stroke="#6DC731" strokeWidth="2.5" strokeLinecap="round"/><circle cx="20" cy="20" r="3" fill="#6DC731"/></svg>,
  <svg viewBox="0 0 40 40" fill="none" key="vision"><path d="M4 20C4 20 10 8 20 8C30 8 36 20 36 20C36 20 30 32 20 32C10 32 4 20 4 20Z" stroke="#6DC731" strokeWidth="2.5" strokeLinejoin="round"/><circle cx="20" cy="20" r="5.5" stroke="#6DC731" strokeWidth="2.5"/><circle cx="20" cy="20" r="2" fill="#6DC731"/></svg>,
  <svg viewBox="0 0 40 40" fill="none" key="values"><path d="M20 5C14 5 8 9 8 15C8 22 14 28 20 35C26 28 32 22 32 15C32 9 26 5 20 5Z" stroke="#6DC731" strokeWidth="2.5" strokeLinejoin="round"/><path d="M14 18L18 22L26 14" stroke="#6DC731" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
]

export default function MissionValues() {
  const { t } = useLang()
  const cards = t('mission.cards')

  return (
    <section className="mission-values">
      <div className="mv-inner">
        <div className="mv-header">
          <div className="mv-badge">
            <span className="mv-dot" />
            {t('mission.badge')}
          </div>
          <h2 className="mv-title">{t('mission.heading')}</h2>
        </div>

        <div className="mv-grid">
          {cards.map((card, i) => (
            <div key={i} className="mv-card">
              <div className="mv-icon">{icons[i]}</div>
              <h3 className="mv-card-title">{card.title}</h3>
              <p className="mv-card-desc">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
