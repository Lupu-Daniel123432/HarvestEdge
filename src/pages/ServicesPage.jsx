import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import './ServicesPage.css'
import heroBg from '../assets/hero-bg.webp'

const API_URL = '/HarvestEdge/api/services.php'

function ServiceCard({ item }) {
  const { t } = useLang()
  return (
    <div className="svc-card">
      <div className="svc-card-img">
        {item.image_url
          ? <img src={item.image_url} alt={item.name} loading="lazy" />
          : <div className="svc-card-img-placeholder" />
        }
      </div>
      <div className="svc-card-body">
        <h3 className="svc-card-name">{item.name}</h3>
        <p className="svc-card-desc">{item.description}</p>
        <div className="svc-card-footer">
          {item.price_eur != null
            ? (
              <span className="svc-price-badge">
                €{parseFloat(item.price_eur).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
                {item.price_note ? <span className="svc-price-note">&nbsp;{item.price_note}</span> : null}
              </span>
            )
            : <span className="svc-price-contact">{t('services.contactPrice')}</span>
          }
          <Link to="/contact" className="svc-card-btn">{t('services.getQuote')}</Link>
        </div>
      </div>
    </div>
  )
}

export default function ServicesPage() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)
  const { t } = useLang()

  useEffect(() => {
    fetch(API_URL)
      .then(res => { if (!res.ok) throw new Error(); return res.json() })
      .then(data => { setCategories(data); setLoading(false) })
      .catch(() => { setError(true); setLoading(false) })
  }, [])

  return (
    <div className="services-page">
      <div className="svc-hero" data-dark-hero style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="svc-hero-inner">
          <div className="svc-badge">
            <span className="svc-dot" />
            {t('services.badge')}
          </div>
          <h1 className="svc-hero-title">{t('services.heading')}</h1>
          <p className="svc-hero-sub">{t('services.sub')}</p>
        </div>
      </div>

      <div className="svc-main">
        <div className="svc-inner">
          {loading && <p className="svc-status">{t('services.loading')}</p>}
          {error   && <p className="svc-status svc-status--error">{t('services.error')}</p>}

          {!loading && !error && categories.map(cat => (
            <div key={cat.category} className="svc-category">
              <div className="svc-cat-header">
                <h2 className="svc-cat-name">{cat.category}</h2>
              </div>
              <div className="svc-grid">
                {cat.items.map(item => (
                  <ServiceCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
