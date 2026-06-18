import { useLang } from '../i18n/LanguageContext'
import './StatsSection.css'

export default function StatsSection() {
  const { t } = useLang()
  const stats = t('stats')

  return (
    <section className="stats-section">
      <div className="stats-inner">
        {stats.map((s, i) => (
          <div key={i} className="stats-item">
            <span className="stats-num">{s.value}</span>
            <span className="stats-lbl">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
