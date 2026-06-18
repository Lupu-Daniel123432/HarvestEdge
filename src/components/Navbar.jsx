import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import './Navbar.css'
import logo from '../assets/logo.webp'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { lang, setLang, t } = useLang()

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector('[data-dark-hero]')
      if (!hero) { setScrolled(false); return }
      setScrolled(hero.getBoundingClientRect().bottom < 80)
    }
    setScrolled(false)
    const timer = setTimeout(onScroll, 0)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { clearTimeout(timer); window.removeEventListener('scroll', onScroll) }
  }, [location.pathname])

  const close = () => setMenuOpen(false)

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand" onClick={close}>
          <img src={logo} alt="HarvestEdge" className="navbar-logo" />
          <span className="navbar-title">HarvestEdge</span>
        </NavLink>

        <ul className={`navbar-links${menuOpen ? ' open' : ''}`}>
          <li><NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''} onClick={close}>{t('nav.home')}</NavLink></li>
          <li><NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''} onClick={close}>{t('nav.about')}</NavLink></li>
          <li><NavLink to="/services" className={({ isActive }) => isActive ? 'active' : ''} onClick={close}>{t('nav.services')}</NavLink></li>
          <li><NavLink to="/blog" className={({ isActive }) => isActive ? 'active' : ''} onClick={close}>{t('nav.blog')}</NavLink></li>
          <li className="mobile-cta-item">
            <Link to="/contact" className="navbar-cta" onClick={close}>{t('nav.contact')}</Link>
          </li>
        </ul>

        <div className="navbar-right">
          <div className="lang-toggle">
            <button
              className={`lang-btn${lang === 'en' ? ' lang-active' : ''}`}
              onClick={() => setLang('en')}
            >EN</button>
            <span className="lang-sep">|</span>
            <button
              className={`lang-btn${lang === 'fr' ? ' lang-active' : ''}`}
              onClick={() => setLang('fr')}
            >FR</button>
          </div>
          <Link to="/contact" className="navbar-cta desktop-cta">{t('nav.contact')}</Link>
        </div>

        <button
          className={`hamburger${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>
    </nav>
  )
}
