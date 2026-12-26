import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { EXPERIENCES, ACHIEVEMENTS } from '../../../data/portfolioData.js';

/**
 * ExperienceApp — Professional leadership roles, club contributions, and achievements.
 * Features certificate preview thumbnails with interactive click-to-enlarge lightbox modal.
 */
export default function ExperienceApp() {
  const [enlargedCert, setEnlargedCert] = useState(null);

  useEffect(() => {
    if (!enlargedCert) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setEnlargedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enlargedCert]);

  return (
    <div className="retro-journey">
      {/* Header — Identical layout and spacing to EducationApp */}
      <div className="retro-journey__header">
        <div>
          <h2 className="retro-journey__title">Leadership & Experience</h2>
          <p className="retro-journey__subtitle">
            Student club governance, event direction, and organizational contributions
          </p>
        </div>

        <div className="retro-journey__section-badge retro-journey__section-badge--teal">
          💼 {EXPERIENCES.length} LEADERSHIP ROLES
        </div>
      </div>

      <div className="retro-journey__body">
        {/* Core Leadership Timeline — directly inside retro-journey__body to match EducationApp gap */}
        <div className="retro-journey__timeline">
          {EXPERIENCES.map((item, idx) => (
            <div
              key={item.id}
              className="retro-journey-card"
              style={{ animationDelay: `${idx * 70}ms` }}
            >
              <div className="retro-journey-card__stamp">
                <span className="retro-journey-card__date">{item.date}</span>
                <span className="retro-journey-card__status-dot retro-journey-card__status-dot--teal" />
              </div>

              <div className="retro-journey-card__content">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                  <h3 className="retro-journey-card__title">{item.role}</h3>
                  {item.date?.toLowerCase().includes('present') && (
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        fontFamily: 'var(--font-pixel)',
                        background: '#EAF7EE',
                        color: 'var(--retro-green)',
                        border: '1.5px solid var(--retro-green)',
                        padding: '0.15rem 0.45rem',
                        borderRadius: '4px',
                      }}
                    >
                      ACTIVE POSITION
                    </span>
                  )}
                </div>

                <div className="retro-journey-card__degree">{item.organization}</div>
                <p className="retro-journey-card__desc">{item.detail}</p>

                {item.highlights && item.highlights.length > 0 && (
                  <div className="retro-journey-card__tags">
                    {item.highlights.map((h) => (
                      <span key={h} className="retro-journey-tag retro-journey-tag--teal">
                        ✦ {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Technical Contributions & Certificates Section */}
        {ACHIEVEMENTS && ACHIEVEMENTS.length > 0 && (
          <div className="retro-journey__section" style={{ marginTop: '0.75rem' }}>
            <div
              className="retro-journey__section-badge"
              style={{
                background: 'var(--retro-yellow)',
                color: 'var(--retro-ink)',
                border: '1.5px solid var(--retro-ink)',
                marginBottom: '1rem',
              }}
            >
              🏆 CONTRIBUTIONS & CERTIFICATIONS ({ACHIEVEMENTS.length})
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(260px, 100%), 1fr))',
                gap: '1rem',
              }}
            >
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.id}
                  style={{
                    background: 'var(--retro-cream-light)',
                    border: 'var(--retro-border-sm)',
                    borderRadius: '10px',
                    padding: '0.85rem',
                    boxShadow: '3px 3px 0px var(--retro-ink)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem',
                  }}
                >
                  {/* Certificate Thumbnail with Enlarge Badge */}
                  {ach.image && (
                    <div
                      className="retro-cert-thumb-wrap"
                      onClick={() => setEnlargedCert(ach)}
                      role="button"
                      tabIndex={0}
                      title={`Click to enlarge ${ach.title} certificate`}
                      aria-label={`${ach.title} certificate — Click to enlarge`}
                      onKeyDown={(e) => e.key === 'Enter' && setEnlargedCert(ach)}
                    >
                      <img
                        src={ach.image}
                        alt={`${ach.title} Certificate`}
                        className="retro-cert-thumb-img"
                        loading="lazy"
                      />
                      <span className="app-profile__photo-zoom-badge">
                        <span aria-hidden="true">🔍</span> Enlarge
                      </span>
                    </div>
                  )}

                  {/* Date & Issuer */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--retro-ink-muted)',
                        fontWeight: 600,
                      }}
                    >
                      {ach.date}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-pixel)',
                        fontSize: '0.65rem',
                        background: 'var(--retro-cream-dark)',
                        padding: '0.12rem 0.4rem',
                        borderRadius: '4px',
                        border: '1px solid var(--retro-ink)',
                        fontWeight: 700,
                      }}
                    >
                      {ach.issuer}
                    </span>
                  </div>

                  {/* Title */}
                  <h4
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      color: 'var(--retro-ink)',
                      margin: '0',
                      lineHeight: '1.3',
                    }}
                  >
                    {ach.title}
                  </h4>

                  {ach.detail && (
                    <p
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.76rem',
                        color: 'var(--retro-ink-muted)',
                        margin: '0',
                        lineHeight: '1.45',
                      }}
                    >
                      {ach.detail}
                    </p>
                  )}

                  {/* Bottom Actions: Enlarge Button & Optional External Link */}
                  {(ach.image || ach.credentialUrl) && (
                    <div
                      style={{
                        marginTop: 'auto',
                        paddingTop: '0.45rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        flexWrap: 'wrap',
                        borderTop: '1px dashed rgba(45, 35, 30, 0.2)',
                      }}
                    >
                      {ach.image && (
                        <button
                          type="button"
                          onClick={() => setEnlargedCert(ach)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            padding: 0,
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            color: 'var(--retro-teal)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                          }}
                        >
                          <span>🔍</span> Enlarge View
                        </button>
                      )}

                      {ach.credentialUrl && (
                        <a
                          href={ach.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.72rem',
                            color: 'var(--retro-coral)',
                            textDecoration: 'underline',
                            fontWeight: 600,
                          }}
                        >
                          Verify Credential ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Enlarged Certificate Lightbox Modal — portaled to body to escape window transform/overflow */}
      {enlargedCert &&
        createPortal(
          <div
            className="retro-photo-modal-overlay"
            onClick={() => setEnlargedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Certificate Viewer"
          >
            <div
              className="retro-photo-modal-card"
              style={{ maxWidth: 'min(640px, 92vw)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="retro-photo-modal-header" style={{ background: 'var(--retro-teal)' }}>
                <div className="retro-photo-modal-title" style={{ color: '#FFF' }}>
                  <span>📜</span>
                  <span>CERTIFICATE // {enlargedCert.issuer.toUpperCase()}</span>
                </div>
                <button
                  type="button"
                  className="retro-photo-modal-close"
                  onClick={() => setEnlargedCert(null)}
                  aria-label="Close certificate viewer"
                  title="Close (Esc)"
                >
                  ✕
                </button>
              </div>

              <div
                className="retro-photo-modal-img-container"
                style={{ background: 'var(--retro-cream-dark)', padding: '1rem' }}
              >
                <img
                  src={enlargedCert.image}
                  alt={`${enlargedCert.title} Certificate`}
                  className="retro-photo-modal-img"
                  style={{
                    maxHeight: 'min(62vh, calc(100dvh - 12rem))',
                    width: 'auto',
                    maxWidth: '100%',
                    objectFit: 'contain',
                    borderRadius: '8px',
                    border: 'var(--retro-border)',
                    background: '#FFF',
                  }}
                />
              </div>

              <div className="retro-photo-modal-footer" style={{ flexWrap: 'wrap', gap: '0.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                  <span className="retro-photo-modal-caption" style={{ fontWeight: 700 }}>
                    {enlargedCert.title}
                  </span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--retro-ink-muted)' }}>
                    Issued by {enlargedCert.issuer} ({enlargedCert.date})
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  {enlargedCert.credentialUrl && (
                    <a
                      href={enlargedCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--retro-coral)',
                        fontWeight: 700,
                        textDecoration: 'underline',
                      }}
                    >
                      Verify ↗
                    </a>
                  )}
                  <span className="retro-photo-modal-badge" style={{ background: 'var(--retro-yellow)' }}>
                    VERIFIED
                  </span>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
