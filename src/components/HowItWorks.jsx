import { useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import './HowItWorks.css'
import img1 from '../assets/how-consultation.webp'
import img2 from '../assets/how-planning.webp'
import img3 from '../assets/how-operations.webp'
import img4 from '../assets/how-results.webp'

const images = [img1, img2, img3, img4]

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)
  const { t } = useLang()
  const steps = t('hiw.steps')

  return (
    <section className="hiw" id="how-it-works">
      <div className="hiw-container">
        <div className="hiw-top">
          <div className="hiw-badge">
            <span className="hiw-dot"></span>
            {t('hiw.badge')}
          </div>
          <h2 className="hiw-heading">{t('hiw.heading')}</h2>
          <p className="hiw-sub">{t('hiw.sub')}</p>
        </div>

        <div className="steps-container">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`step-card${activeStep === i ? ' active' : ''}`}
              onClick={() => setActiveStep(i)}
            >
              <span className="step-label">{t('hiw.stepLabel')} {i + 1}</span>
              <img src={images[i]} alt={step.title} className="card-bg-image" />
              <div className="card-bottom">
                <h3 className="card-title">{step.title}</h3>
                <p className="card-desc">
                  {activeStep === i ? step.fullDesc : step.shortDesc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
