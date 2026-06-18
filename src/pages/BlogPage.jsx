import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import './BlogPage.css'
import heroBg from '../assets/hero-bg.webp'

const API_URL = '/HarvestEdge/api/blog.php'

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
  return <span className="blog-cat" style={{ '--cat-color': color }}>{category}</span>
}

function FeaturedPost({ post, t }) {
  return (
    <div className="blog-featured">
      <div className="blog-featured-img">
        {post.image_url
          ? <img src={post.image_url} alt={post.title} loading="lazy" />
          : <div className="blog-featured-placeholder" />
        }
        <span className="blog-featured-tag">{t('blog.featured')}</span>
      </div>
      <div className="blog-featured-body">
        <CategoryBadge category={post.category} />
        <h2 className="blog-featured-title">{post.title}</h2>
        <p className="blog-featured-excerpt">{post.excerpt}</p>
        <div className="blog-featured-footer">
          <div className="blog-meta">
            <span>{post.date_label}</span>
            <span className="blog-meta-dot">·</span>
            <span>{post.read_time}</span>
          </div>
          <Link to={`/blog/${post.id}`} className="blog-read-btn">{t('blog.readFull')}</Link>
        </div>
      </div>
    </div>
  )
}

function PostCard({ post, t }) {
  return (
    <div className="blog-card">
      <div className="blog-card-img">
        {post.image_url
          ? <img src={post.image_url} alt={post.title} loading="lazy" />
          : <div className="blog-card-placeholder" />
        }
      </div>
      <div className="blog-card-body">
        <CategoryBadge category={post.category} />
        <h3 className="blog-card-title">{post.title}</h3>
        <p className="blog-card-excerpt">{post.excerpt}</p>
        <div className="blog-card-footer">
          <div className="blog-meta">
            <span>{post.date_label}</span>
            <span className="blog-meta-dot">·</span>
            <span>{post.read_time}</span>
          </div>
          <Link to={`/blog/${post.id}`} className="blog-read-link">{t('blog.read')}</Link>
        </div>
      </div>
    </div>
  )
}

export default function BlogPage() {
  const [posts, setPosts]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const { t } = useLang()

  useEffect(() => {
    fetch(API_URL)
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => { setPosts(data); setLoading(false) })
      .catch(() => { setError(true); setLoading(false) })
  }, [])

  const featured  = posts.find(p => p.featured)
  const restPosts = posts.filter(p => !p.featured)

  return (
    <div className="blog-page">
      <div className="blog-hero" data-dark-hero style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="blog-hero-inner">
          <div className="blog-badge">
            <span className="blog-badge-dot" />
            {t('blog.badge')}
          </div>
          <h1 className="blog-hero-title">{t('blog.heading')}</h1>
          <p className="blog-hero-sub">{t('blog.sub')}</p>
        </div>
      </div>

      <div className="blog-main">
        <div className="blog-inner">
          {loading && <p className="blog-status">{t('blog.loading')}</p>}
          {error   && <p className="blog-status blog-status--error">{t('blog.error')}</p>}

          {!loading && !error && (
            <>
              {featured && <FeaturedPost post={featured} t={t} />}
              <div className="blog-grid">
                {restPosts.map(post => (
                  <PostCard key={post.id} post={post} t={t} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
