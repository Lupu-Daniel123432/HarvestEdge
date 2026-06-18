import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import './Footer.css'
import logo from '../assets/logo.webp'

const socials = [
  {
    label: 'Facebook',
    href: '#',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>,
  },
  {
    label: 'Instagram',
    href: '#',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" /></svg>,
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>,
  },
]

export default function Footer() {
  const [svcNames, setSvcNames] = useState([])
  const { t } = useLang()
  const navLinks = t('footer.navLinks')

  useEffect(() => {
    fetch('/HarvestEdge/api/services.php')
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => {
        const names = data.flatMap(cat => cat.items.map(i => i.name)).slice(0, 7)
        setSvcNames(names)
      })
      .catch(() => {})
  }, [])

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">

          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src={logo} alt="HarvestEdge" className="footer-logo-img" />
              <span className="footer-logo-text">HarvestEdge</span>
            </Link>
            <p className="footer-tagline">{t('footer.tagline')}</p>
            <div className="footer-socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} className="social-btn" aria-label={s.label} target="_blank" rel="noreferrer">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">{t('footer.quickLinks')}</h4>
            <ul className="footer-links">
              {navLinks.map(link => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">{t('footer.services')}</h4>
            <ul className="footer-links">
              {svcNames.length > 0
                ? svcNames.map(name => (
                    <li key={name}><Link to="/services">{name}</Link></li>
                  ))
                : (
                  <>
                    <li><Link to="/services">Plowing &amp; Cultivating</Link></li>
                    <li><Link to="/services">Precision Seeding</Link></li>
                    <li><Link to="/services">Crop Harvesting</Link></li>
                    <li><Link to="/services">Drone Spraying</Link></li>
                    <li><Link to="/services">Land Leveling</Link></li>
                  </>
                )
              }
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">{t('footer.contact')}</h4>
            <ul className="footer-contact">
              <li>
                <span className="contact-icon">
                  <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
                </span>
                <a href="mailto:hello@harvestedge.com">hello@harvestedge.com</a>
              </li>
              <li>
                <span className="contact-icon">
                  <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                </span>
                <a href="tel:+33561234567">+33 5 61 23 45 67</a>
              </li>
              <li>
                <span className="contact-icon">
                  <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                </span>
                <span>8 Allée des Moissons,<br />31000 Toulouse, France</span>
              </li>
              <li>
                <span className="contact-icon contact-icon--cta" />
                <Link to="/contact" className="footer-contact-cta">{t('footer.contactCta')}</Link>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>{t('footer.copyright')}</p>
          <div className="footer-bottom-links">
            <Link to="/privacy">{t('footer.privacy')}</Link>
            <Link to="/terms">{t('footer.terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
