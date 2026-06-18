import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import './Hero.css'
import heroBg from '../assets/hero-bg.webp'

export default function Hero() {
  const { t } = useLang()
  const stats = t('hero.stats')

  return (
    <section className="hero" data-dark-hero style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="hero-content">
        <h1>{t('hero.title')}</h1>
        <p>{t('hero.desc')}</p>
        <div className="hero-stats">
          {stats.map((s, i) => (
            <div key={i} className="stat">
              <span className="stat-number">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
        <Link to="/contact" className="hero-cta">{t('hero.cta')}</Link>
      </div>
    </section>
  )
}
