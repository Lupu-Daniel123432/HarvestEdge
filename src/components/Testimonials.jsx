import { useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'
import './Testimonials.css'

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase()
}

function Stars() {
  return (
    <div className="t-stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 16 16" fill="#6DC731">
          <path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.4l-3.7 1.9.7-4.1-3-2.9 4.2-.7z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const wrapRef   = useRef(null)
  const dragging  = useRef(false)
  const startX    = useRef(0)
  const scrollBeg = useRef(0)
  const { t } = useLang()
  const reviews = t('testimonials.items')

  const cardStep = () => {
    const card = wrapRef.current?.querySelector('.t-card')
    return card ? card.offsetWidth + 24 : 364
  }

  const scroll = (dir) => {
    wrapRef.current?.scrollBy({ left: dir * cardStep(), behavior: 'smooth' })
  }

  const onMouseDown = (e) => {
    dragging.current  = true
    startX.current    = e.clientX
    scrollBeg.current = wrapRef.current.scrollLeft
    wrapRef.current.style.scrollSnapType = 'none'
    wrapRef.current.style.cursor = 'grabbing'
  }

  const onMouseMove = (e) => {
    if (!dragging.current) return
    wrapRef.current.scrollLeft = scrollBeg.current - (e.clientX - startX.current)
  }

  const onMouseUp = () => {
    if (!dragging.current) return
    dragging.current = false
    wrapRef.current.style.scrollSnapType = ''
    wrapRef.current.style.cursor = 'grab'
  }

  return (
    <section className="testimonials">
      <div className="t-inner">
        <div className="t-header">
          <div className="t-badge">
            <span className="t-dot" />
            {t('testimonials.badge')}
          </div>
          <h2 className="t-title">{t('testimonials.heading')}</h2>
          <p className="t-desc">{t('testimonials.sub')}</p>
        </div>

        <div className="t-carousel-outer">
          <button className="t-nav-btn" onClick={() => scroll(-1)} aria-label={t('testimonials.prev')}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="13 5 8 10 13 15" />
            </svg>
          </button>

          <div
            className="t-carousel-wrap"
            ref={wrapRef}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
          >
            {reviews.map((r, i) => (
              <div key={i} className="t-card">
                <span className="t-quote">"</span>
                <Stars />
                <p className="t-text">{r.text}</p>
                <div className="t-author">
                  <div className="t-avatar">{getInitials(r.author)}</div>
                  <p className="t-name">{r.author}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="t-nav-btn" onClick={() => scroll(1)} aria-label={t('testimonials.next')}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="7 5 12 10 7 15" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
