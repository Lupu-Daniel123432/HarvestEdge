import { useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import './AboutPage.css'
import heroBg from '../assets/hero-bg.webp'
import img1 from '../assets/about-hero-1.webp'
import img2 from '../assets/about-hero-2.webp'
import img3 from '../assets/about-hero-3.webp'
import OurTeam from '../components/OurTeam'
import StatsSection from '../components/StatsSection'
import MissionValues from '../components/MissionValues'
import WhyChooseUs from '../components/WhyChooseUs'
import Testimonials from '../components/Testimonials'
import AboutCTA from '../components/AboutCTA'

const photos = [img1, img2, img3]

export default function AboutPage() {
  const [activePhoto, setActivePhoto] = useState(null)
  const { t } = useLang()

  const handlePhoto = (i) => setActivePhoto(activePhoto === i ? null : i)

  return (
    <>
    <section className="about-pg-hero" data-dark-hero style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="about-pg-overlay" />
      <div className="about-pg-content">

        <div className="about-pg-left">
          <div className="about-pg-text">
            <h1 className="about-pg-title">{t('aboutPage.badge')}</h1>
            <h2 className="about-pg-subtitle">{t('aboutPage.heading')}</h2>
            <p className="about-pg-desc">{t('aboutPage.sub')}</p>
          </div>
          <div className="about-pg-photos">
            {photos.map((src, i) => (
              <div
                key={i}
                className={`ap-card ap-card--${i + 1}${activePhoto === i ? ' active' : ''}`}
                onClick={() => handlePhoto(i)}
              >
                <img src={src} alt={`Photo ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="about-pg-right">
          <div className="ap-tag">
            <span className="ap-dot"></span>
            {t('aboutPage.tagline')}
          </div>
          <div className="ap-card-text">
            <p>{t('aboutPage.story')}</p>
          </div>
          <div className="ap-tag ap-tag--outline">
            <span className="ap-dot"></span>
            {t('aboutPage.builtTag')}
          </div>
        </div>

      </div>
    </section>
    <OurTeam />
    <StatsSection />
    <MissionValues />
    <WhyChooseUs />
    <Testimonials />
    <AboutCTA />
    </>
  )
}
