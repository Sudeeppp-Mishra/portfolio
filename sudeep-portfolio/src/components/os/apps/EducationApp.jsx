import { EDUCATION } from '../../../data/portfolioData.js';

/**
 * EducationApp — Formal academic records, degree credentials, and coursework.
 * Styled like authentic retro dot-matrix school transcripts.
 */
export default function EducationApp() {
  return (
    <div className="retro-journey">
      {/* Header */}
      <div className="retro-journey__header">
        <div>
          <h2 className="retro-journey__title">Academic Education</h2>
          <p className="retro-journey__subtitle">
            Formal degrees, engineering coursework & academic milestones
          </p>
        </div>

        <div className="retro-journey__section-badge retro-journey__section-badge--coral">
          🎓 {EDUCATION.length} ACADEMIC RECORDS
        </div>
      </div>

      <div className="retro-journey__body">
        <div className="retro-journey__timeline">
          {EDUCATION.map((item, idx) => (
            <div
              key={item.id}
              className="retro-journey-card"
              style={{ animationDelay: `${idx * 70}ms` }}
            >
              <div className="retro-journey-card__stamp">
                <span className="retro-journey-card__date">{item.date}</span>
                <span className="retro-journey-card__status-dot" />
              </div>

              <div className="retro-journey-card__content">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                  <h3 className="retro-journey-card__title">{item.institution}</h3>
                  {idx === 0 && (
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
                      CURRENT ENROLLMENT
                    </span>
                  )}
                </div>

                {item.subtitle && (
                  <div className="retro-journey-card__subtitle">{item.subtitle}</div>
                )}
                <div className="retro-journey-card__degree">{item.degree}</div>
                <p className="retro-journey-card__desc">{item.detail}</p>

                {item.highlights && item.highlights.length > 0 && (
                  <div className="retro-journey-card__tags">
                    {item.highlights.map((h) => (
                      <span key={h} className="retro-journey-tag">
                        ✦ {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
