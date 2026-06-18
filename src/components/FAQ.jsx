import { useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import './FAQ.css'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const { t } = useLang()
  const faqs = t('faq.items')

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="faq" id="faq">
      <div className="faq-container">
        <div className="faq-top">
          <div className="faq-badge">
            <span className="faq-dot"></span>
            {t('faq.badge')}
          </div>
          <h2 className="faq-heading">{t('faq.heading')}</h2>
        </div>

        <div className="faq-list">
          {faqs.map((item, i) => (
            <div key={i} className={`faq-item${openIndex === i ? ' open' : ''}`}>
              <button className="faq-question" onClick={() => toggle(i)}>
                <span className="faq-q-text">{item.q}</span>
                <span className="faq-arrow">↓</span>
              </button>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
