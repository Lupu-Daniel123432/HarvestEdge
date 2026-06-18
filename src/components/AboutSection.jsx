import { useLang } from '../i18n/LanguageContext'
import './AboutSection.css'
import imgPlowing   from '../assets/about-plowing.webp'
import imgSeeding   from '../assets/about-seeding.webp'
import imgHarvesting from '../assets/about-harvesting.webp'

const images = [imgPlowing, imgSeeding, imgHarvesting]

export default function AboutSection() {
  const { t } = useLang()
  const services = t('about.services')

  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-header">
          <div className="about-badge">
            <span className="badge-dot"></span>
            {t('about.badge')}
          </div>
          <h2 className="about-heading">{t('about.mission')}</h2>
        </div>

        <div className="about-cards">
          {services.map((s, i) => (
            <div key={i} className="service-card">
              <img src={images[i]} alt={s.name} className="card-img" />
              <h3 className="card-title">{s.name}</h3>
              <p className="card-desc">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="about-footer">
          <button className="about-cta">{t('about.viewAll')}</button>
        </div>
      </div>
    </section>
  )
}
