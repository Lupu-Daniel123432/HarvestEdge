import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import './BlogPostPage.css'
import ctaBg from '../assets/cta-bg.webp'

const API_URL = '/HarvestEdge/api/blog_post.php'

const categoryColors = {
  'Precision Farming': '#6DC731',
  'Soil Management':   '#8b5a2b',
  'Technology':        '#2563eb',
  'Harvesting':        '#d97706',
  'Land Management':   '#059669',
  'Company News':      '#7c3aed',
}

function CategoryBadge({ category }) {
  const color = categoryColors[category] || '#6DC731'
  return <span className="bp-cat" style={{ '--cat-color': color }}>{category}</span>
}

function RelatedCard({ post }) {
  return (
    <Link to={`/blog/${post.id}`} className="bp-related-card">
      <div className="bp-related-img">
        {post.image_url
          ? <img src={post.image_url} alt={post.title} loading="lazy" />
          : <div className="bp-related-placeholder" />
        }
      </div>
      <div className="bp-related-body">
        <CategoryBadge category={post.category} />
        <p className="bp-related-title">{post.title}</p>
        <span className="bp-related-meta">{post.date_label} · {post.read_time}</span>
      </div>
    </Link>
  )
}

export default function BlogPostPage() {
  const { id } = useParams()
  const [post, setPost]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const { t } = useLang()

  useEffect(() => {
    setLoading(true)
    setPost(null)
    fetch(`${API_URL}?id=${id}`)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then(data => { setPost(data); setLoading(false) })
      .catch(() => { setError(true); setLoading(false) })
  }, [id])

  if (loading) {
    return <div className="bp-status-wrap"><p className="bp-status">{t('blogPost.loading')}</p></div>
  }
  if (error || !post) {
    return (
      <div className="bp-status-wrap">
        <p className="bp-status bp-status--error">{error ? t('blogPost.error') : t('blogPost.notFound')}</p>
        <Link to="/blog" className="bp-back">{t('blogPost.back')}</Link>
      </div>
    )
  }

  return (
    <div className="bp-page">
      <div className="bp-hero" data-dark-hero>
        {post.image_url
          ? <img src={post.image_url} alt={post.title} className="bp-hero-img" />
          : <div className="bp-hero-placeholder" />
        }
        <div className="bp-hero-overlay" />
        <div className="bp-hero-inner">
          <Link to="/blog" className="bp-back-link">{t('blogPost.back')}</Link>
          <CategoryBadge category={post.category} />
          <h1 className="bp-title">{post.title}</h1>
          <div className="bp-meta">
            <span className="bp-author">
              <span className="bp-author-avatar">HE</span>
              {t('blogPost.author')}
            </span>
            <span className="bp-meta-sep">·</span>
            <span>{post.date_label}</span>
            <span className="bp-meta-sep">·</span>
            <span>{post.read_time}</span>
          </div>
        </div>
      </div>

      <div className="bp-main">
        <div className="bp-inner">
          <div className="bp-article">
            <p className="bp-lead">{post.excerpt}</p>
            {post.sections.map((sec, i) => (
              <div key={i} className="bp-section">
                {sec.heading && <h2 className="bp-section-heading">{sec.heading}</h2>}
                <p className="bp-section-body">{sec.body}</p>
              </div>
            ))}
          </div>

          <div className="bp-cta" style={{ backgroundImage: `url(${ctaBg})` }}>
            <div className="bp-cta-body">
              <h3 className="bp-cta-title">{t('blogPost.ctaHeading')}</h3>
              <p className="bp-cta-desc">{t('blogPost.ctaSub')}</p>
              <Link to="/contact" className="bp-cta-btn">{t('blogPost.ctaBtn')}</Link>
            </div>
          </div>

          {post.related && post.related.length > 0 && (
            <div className="bp-related">
              <h3 className="bp-related-title">{t('blogPost.moreIn')} {post.category}</h3>
              <div className="bp-related-grid">
                {post.related.map(r => (
                  <RelatedCard key={r.id} post={r} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
