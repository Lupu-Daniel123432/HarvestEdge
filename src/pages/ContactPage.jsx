import { useState, useEffect } from 'react'
import { useLang } from '../i18n/LanguageContext'
import './ContactPage.css'
import heroBg from '../assets/hero-bg.webp'

const empty = {
  firstName: '',
  lastName: '',
  email: '',
  farmSize: '',
  service: '',
  message: '',
}

export default function ContactPage() {
  const [form, setForm]           = useState(empty)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors]       = useState({})
  const [loading, setLoading]     = useState(false)
  const [serverError, setServerError] = useState('')
  const [services, setServices]   = useState([])
  const { t } = useLang()

  const fallbackServices = [
    'Modern Plowing & Cultivating',
    'Precision Seeding',
    'Efficient Harvesting',
    'Storage & Logistics',
    'General Inquiry',
  ]

  useEffect(() => {
    fetch('/HarvestEdge/api/services.php')
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => {
        const names = data.flatMap(cat => cat.items.map(i => i.name))
        if (names.length) setServices([...names, 'General Inquiry'])
      })
      .catch(() => {})
  }, [])

  const displayServices = services.length ? services : fallbackServices

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = t('contact.errors.required')
    if (!form.lastName.trim())  e.lastName  = t('contact.errors.required')
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = t('contact.errors.email')
    if (form.farmSize !== '') {
      const n = parseFloat(form.farmSize)
      if (isNaN(n) || n < 0) e.farmSize = t('contact.errors.farmSize')
    }
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }

    setLoading(true)
    setServerError('')

    try {
      const res = await fetch('/HarvestEdge/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        setServerError(data.error || t('contact.errors.server'))
      } else {
        setSubmitted(true)
        setForm(empty)
      }
    } catch {
      setServerError(t('contact.errors.connect'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="contact-page">

      <div className="contact-hero" data-dark-hero style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="contact-hero-inner">
          <div className="contact-badge">
            <span className="contact-dot" />
            {t('contact.badge')}
          </div>
          <h1 className="contact-hero-title">{t('contact.heading')}</h1>
          <p className="contact-hero-sub">{t('contact.sub')}</p>
        </div>
      </div>

      <div className="contact-main">
        <div className="contact-inner">

          <div className="contact-info">
            <h2 className="contact-info-title">{t('contact.infoTitle')}</h2>
            <p className="contact-info-desc">{t('contact.infoDesc')}</p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 22 22" fill="none"><path d="M11 2C7.69 2 5 4.69 5 8c0 4.5 6 12 6 12s6-7.5 6-12c0-3.31-2.69-6-6-6Zm0 8.5A2.5 2.5 0 1 1 11 5.5a2.5 2.5 0 0 1 0 5Z" fill="#6DC731"/></svg>
                </div>
                <div>
                  <p className="contact-detail-label">{t('contact.labels.address')}</p>
                  <p className="contact-detail-value">8 Allée des Moissons, 31000 Toulouse, France</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 22 22" fill="none"><path d="M6.6 10.8a14.4 14.4 0 0 0 4.6 4.6l1.5-1.5a.97.97 0 0 1 1-.23 11.1 11.1 0 0 0 3.48.56.98.98 0 0 1 .98.98V18a.98.98 0 0 1-.98.98C8.62 18.98 3 13.36 3 6.38A.98.98 0 0 1 3.98 5.4H6.5a.98.98 0 0 1 .98.98c0 1.22.2 2.4.56 3.48a.97.97 0 0 1-.24.94L6.6 10.8Z" fill="#6DC731"/></svg>
                </div>
                <div>
                  <p className="contact-detail-label">{t('contact.labels.phone')}</p>
                  <p className="contact-detail-value">+33 5 61 23 45 67</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 22 22" fill="none"><path d="M19 4H3a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1Zm-1 2-7 5.25L4 6h14Zm0 10H4V8.25L11 13l7-4.75V16Z" fill="#6DC731"/></svg>
                </div>
                <div>
                  <p className="contact-detail-label">{t('contact.labels.email')}</p>
                  <p className="contact-detail-value">contact@harvestedge.com</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="8" stroke="#6DC731" strokeWidth="2"/><path d="M11 7v4l2.5 2.5" stroke="#6DC731" strokeWidth="2" strokeLinecap="round"/></svg>
                </div>
                <div>
                  <p className="contact-detail-label">{t('contact.labels.hours')}</p>
                  <p className="contact-detail-value">{t('contact.labels.hoursVal')}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            {submitted ? (
              <div className="contact-success">
                <div className="contact-success-icon">
                  <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="24" fill="#f0fae6"/><path d="M14 25l7 7 13-14" stroke="#6DC731" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <h3>{t('contact.success.heading')}</h3>
                <p>{t('contact.success.sub')}</p>
                <button className="contact-submit" onClick={() => setSubmitted(false)}>
                  {t('contact.success.again')}
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="cf-row">
                  <div className="cf-field">
                    <label className="cf-label">{t('contact.form.firstName')} <span>*</span></label>
                    <input className={`cf-input${errors.firstName ? ' cf-error' : ''}`} name="firstName" value={form.firstName} onChange={update} placeholder={t('contact.form.firstPh')} />
                    {errors.firstName && <p className="cf-err-msg">{errors.firstName}</p>}
                  </div>
                  <div className="cf-field">
                    <label className="cf-label">{t('contact.form.lastName')} <span>*</span></label>
                    <input className={`cf-input${errors.lastName ? ' cf-error' : ''}`} name="lastName" value={form.lastName} onChange={update} placeholder={t('contact.form.lastPh')} />
                    {errors.lastName && <p className="cf-err-msg">{errors.lastName}</p>}
                  </div>
                </div>

                <div className="cf-field">
                  <label className="cf-label">{t('contact.form.email')} <span>*</span></label>
                  <input className={`cf-input${errors.email ? ' cf-error' : ''}`} type="email" name="email" value={form.email} onChange={update} placeholder={t('contact.form.emailPh')} />
                  {errors.email && <p className="cf-err-msg">{errors.email}</p>}
                </div>

                <div className="cf-row">
                  <div className="cf-field">
                    <label className="cf-label">{t('contact.form.farmSize')}</label>
                    <input className={`cf-input${errors.farmSize ? ' cf-error' : ''}`} type="number" name="farmSize" value={form.farmSize} onChange={update} placeholder={t('contact.form.farmPh')} min="0" step="any" />
                    {errors.farmSize && <p className="cf-err-msg">{errors.farmSize}</p>}
                  </div>
                  <div className="cf-field">
                    <label className="cf-label">{t('contact.form.service')}</label>
                    <select className="cf-input cf-select" name="service" value={form.service} onChange={update}>
                      <option value="">{t('contact.form.servicePh')}</option>
                      {displayServices.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="cf-field">
                  <label className="cf-label">{t('contact.form.message')}</label>
                  <textarea className="cf-input cf-textarea" name="message" value={form.message} onChange={update} placeholder={t('contact.form.messagePh')} />
                </div>

                {serverError && <p className="cf-err-msg cf-server-error">{serverError}</p>}
                <button type="submit" className="contact-submit" disabled={loading}>
                  {loading ? t('contact.form.submitting') : t('contact.form.submit')}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

    </div>
  )
}
