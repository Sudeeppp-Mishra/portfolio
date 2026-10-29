import { useState } from 'react';
import { EDUCATION, EXPERIENCES } from '../../../data/portfolioData.js';

/**
 * JourneyApp — Timeline of academic credentials & leadership experience,
 * styled like punch cards / dot-matrix records with interactive tabs.
 */
export default function JourneyApp() {
  const [tab, setTab] = useState('all'); // 'all' | 'education' | 'experience'

  return (
    <div className="retro-journey">
      {/* Header with Switch Tabs */}
      <div className="retro-journey__header">
        <div>
          <h2 className="retro-journey__title">Academic & Leadership Journey</h2>
          <p className="retro-journey__subtitle">Chronological record of education, projects & experience</p>
        </div>

        {/* Tab Buttons */}
        <div className="retro-journey__tabs">
          {[
            { id: 'all', label: 'All Records' },
            { id: 'education', label: 'Education' },
            { id: 'experience', label: 'Leadership' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`retro-journey__tab-btn ${tab === t.id ? 'retro-journey__tab-btn--active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="retro-journey__body">
        {/* Education Section */}
        {(tab === 'all' || tab === 'education') && (
          <section className="retro-journey__section">
            <div className="retro-journey__section-badge retro-journey__section-badge--coral">
              🎓 EDUCATION
            </div>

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
                    <h3 className="retro-journey-card__title">{item.institution}</h3>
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
          </section>
        )}

        {/* Leadership & Experience Section */}
        {(tab === 'all' || tab === 'experience') && (
          <section className="retro-journey__section">
            <div className="retro-journey__section-badge retro-journey__section-badge--teal">
              💼 LEADERSHIP & ACTIVITIES
            </div>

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
                    <h3 className="retro-journey-card__title">{item.role}</h3>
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
          </section>
        )}
      </div>
    </div>
  );
}
