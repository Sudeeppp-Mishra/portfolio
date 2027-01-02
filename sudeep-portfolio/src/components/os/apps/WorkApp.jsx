import { useState } from 'react';
import { PROJECTS } from '../../../data/portfolioData.js';
import { ExternalLinkIcon, GithubIcon, ChevronLeftIcon } from '../AppIcons.jsx';

/**
 * WorkApp — Projects & Software showcase with vintage software box packaging,
 * interactive category filters, and smooth detail animations.
 */
export default function WorkApp() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'web') return p.tech.some((t) => ['React', 'FastAPI', 'Node.js', 'Express.js'].includes(t));
    if (filter === 'ai') return p.tech.some((t) => ['PyTorch', 'ResNet18', 'OpenCV', 'EasyOCR', 'Rasterio'].includes(t));
    if (filter === 'python') return p.tech.includes('Python');
    if (filter === 'java') return p.tech.includes('Java');
    return true;
  });

  if (selectedProject) {
    const p = selectedProject;
    return (
      <div className="retro-work-detail-view">
        <button
          type="button"
          className="retro-work__back-btn"
          onClick={() => setSelectedProject(null)}
        >
          <ChevronLeftIcon width={16} height={16} />
          <span>Back to All Projects</span>
        </button>

        <div className="retro-work-detail-card">
          <div className="retro-work-detail__img-wrap">
            {p.image ? (
              <img src={p.image} alt={p.title} className="retro-work-detail__img" />
            ) : (
              <div className={`retro-work-banner retro-work-banner--detail retro-work-banner--${p.bannerAccent || 'coral'}`}>
                <span className="retro-work-banner__tag">{p.bannerTag || p.title}</span>
                <span className="retro-work-banner__title">{p.title}</span>
              </div>
            )}
            <div className="retro-work-detail__badge">FEATURED RELEASE</div>
          </div>

          <div className="retro-work-detail__content">
            <h2 className="retro-work-detail__title">{p.title}</h2>
            {p.subtitle && <p className="retro-work-detail__subtitle">{p.subtitle}</p>}
            <p className="retro-work-detail__desc">{p.description}</p>

            {p.highlights && p.highlights.length > 0 && (
              <div className="retro-work-detail__section">
                <h4 className="retro-work-detail__section-title">KEY COMPONENTS & FEATURES</h4>
                <ul className="retro-work-detail__highlights">
                  {p.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="retro-work-detail__section">
              <h4 className="retro-work-detail__section-title">TECH STACK</h4>
              <div className="retro-work-detail__tags">
                {p.tech.map((t, i) => (
                  <span
                    key={t}
                    className="retro-work-tag"
                    style={{
                      animationDelay: `${i * 40}ms`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="retro-work-detail__actions">
              {p.githubUrl && (
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="retro-btn retro-btn--coral"
                >
                  <GithubIcon width={16} height={16} />
                  <span>View Repository</span>
                </a>
              )}
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="retro-btn retro-btn--teal"
                >
                  <ExternalLinkIcon width={16} height={16} />
                  <span>Live Preview</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="retro-work">
      {/* Header & Filter bar */}
      <div className="retro-work__header">
        <div>
          <h2 className="retro-work__title">Featured Projects</h2>
          <p className="retro-work__subtitle">Software engineering projects & system prototypes</p>
        </div>

        {/* Filter Pills */}
        <div className="retro-work__filters">
          {[
            { id: 'all', label: `All [${PROJECTS.length}]` },
            { id: 'web', label: 'Web & API' },
            { id: 'ai', label: 'AI & Geo' },
            { id: 'python', label: 'Python' },
            { id: 'java', label: 'Java Swing' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              className={`retro-work__filter-pill ${filter === btn.id ? 'retro-work__filter-pill--active' : ''}`}
              onClick={() => setFilter(btn.id)}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="retro-work__grid">
        {filteredProjects.map((p, idx) => (
          <article
            key={p.id}
            className="retro-work-card"
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <div className="retro-work-card__thumb-container">
              {p.image ? (
                <img src={p.image} alt={p.title} className="retro-work-card__thumb" />
              ) : (
                <div className={`retro-work-banner retro-work-banner--${p.bannerAccent || 'coral'}`}>
                  <span className="retro-work-banner__tag">{p.bannerTag || p.title}</span>
                  <span className="retro-work-banner__title">{p.title}</span>
                </div>
              )}
            </div>

            <div className="retro-work-card__body">
              <h3 className="retro-work-card__title">{p.title}</h3>
              <p className="retro-work-card__desc">{p.description}</p>

              <div className="retro-work-card__tech-row">
                {p.tech.slice(0, 3).map((t) => (
                  <span key={t} className="retro-work-tech-pill">{t}</span>
                ))}
                {p.tech.length > 3 && (
                  <span className="retro-work-tech-pill retro-work-tech-pill--more">
                    +{p.tech.length - 3}
                  </span>
                )}
              </div>

              <div className="retro-work-card__footer">
                <button
                  type="button"
                  className="retro-work-card__btn-inspect"
                  onClick={() => setSelectedProject(p)}
                >
                  Details →
                </button>
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-work-card__btn-gh retro-work-card__btn-live"
                    title="Open Live Preview"
                    aria-label={`Open Live Preview for ${p.title}`}
                  >
                    <ExternalLinkIcon width={14} height={14} />
                    <span>Live</span>
                  </a>
                )}
                {p.githubUrl && (
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-work-card__btn-gh"
                    title="View GitHub Repository"
                    aria-label={`View GitHub Repository for ${p.title}`}
                  >
                    <GithubIcon width={14} height={14} />
                    <span>Code</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
