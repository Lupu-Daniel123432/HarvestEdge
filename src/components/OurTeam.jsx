import { useState, useEffect } from 'react'
import { useLang } from '../i18n/LanguageContext'
import './OurTeam.css'

const API_URL = '/HarvestEdge/api/employees.php'

function AvatarPlaceholder() {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <circle cx="40" cy="28" r="17" fill="rgba(255,255,255,0.65)" />
      <ellipse cx="40" cy="68" rx="26" ry="17" fill="rgba(255,255,255,0.65)" />
    </svg>
  )
}

export default function OurTeam() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)
  const { t } = useLang()

  useEffect(() => {
    fetch(API_URL)
      .then(res => { if (!res.ok) throw new Error(); return res.json() })
      .then(data => { setMembers(data); setLoading(false) })
      .catch(() => { setError(true); setLoading(false) })
  }, [])

  return (
    <section className="our-team">
      <div className="our-team-inner">
        <div className="our-team-header">
          <div className="team-header-left">
            <div className="team-badge">
              <span className="team-dot" />
              {t('team.badge')}
            </div>
          </div>
          <div className="team-header-right">
            <h2 className="team-title">{t('team.heading')}</h2>
            <p className="team-desc">{t('team.sub')}</p>
          </div>
        </div>

        {loading && <p className="team-status">{t('team.loading')}</p>}
        {error   && <p className="team-status team-error">{t('team.error')}</p>}

        {!loading && !error && (
          <div className="team-grid">
            {members.map(member => (
              <div key={member.id} className="team-card">
                <div className="team-avatar">
                  {member.image_url
                    ? <img src={member.image_url} alt={member.name} />
                    : <AvatarPlaceholder />
                  }
                </div>
                <p className="team-name">{member.name}</p>
                <p className="team-role">{member.position}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
