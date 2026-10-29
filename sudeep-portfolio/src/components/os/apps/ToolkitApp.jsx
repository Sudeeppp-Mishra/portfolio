import { useState } from 'react';
import { SKILL_CATEGORIES } from '../../../data/portfolioData.js';

/* Dedicated Retro SVG Glyphs for Each Engineering Category */
function CodeGlyphIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
      <line x1="14" y1="4" x2="10" y2="20" opacity="0.6" />
    </svg>
  );
}

function FrontendGlyphIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="20" height="15" rx="2" />
      <line x1="2" y1="8" x2="22" y2="8" />
      <circle cx="5" cy="5.5" r="0.8" fill="currentColor" />
      <circle cx="8" cy="5.5" r="0.8" fill="currentColor" />
      <rect x="5" y="11" width="6" height="4" rx="1" />
      <line x1="14" y1="11" x2="19" y2="11" />
      <line x1="14" y1="14" x2="17" y2="14" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="18" x2="12" y2="21" />
    </svg>
  );
}

function BackendGlyphIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="8" rx="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" strokeWidth="3" />
      <line x1="10" y1="6" x2="10.01" y2="6" strokeWidth="3" />
      <line x1="6" y1="18" x2="6.01" y2="18" strokeWidth="3" />
      <line x1="10" y1="18" x2="10.01" y2="18" strokeWidth="3" />
      <line x1="15" y1="6" x2="18" y2="6" />
      <line x1="15" y1="18" x2="18" y2="18" />
    </svg>
  );
}

function DatabaseGlyphIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );
}

function ToolsGlyphIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

const CATEGORY_COMPONENTS = {
  languages: {
    icon: CodeGlyphIcon,
    colorClass: 'retro-cat-icon--languages',
  },
  frontend: {
    icon: FrontendGlyphIcon,
    colorClass: 'retro-cat-icon--frontend',
  },
  backend: {
    icon: BackendGlyphIcon,
    colorClass: 'retro-cat-icon--backend',
  },
  databases: {
    icon: DatabaseGlyphIcon,
    colorClass: 'retro-cat-icon--databases',
  },
  tools: {
    icon: ToolsGlyphIcon,
    colorClass: 'retro-cat-icon--tools',
  },
};

/**
 * ToolkitApp — Skills, programming languages, and engineering tools
 * with bespoke retro SVG icons for each domain.
 */
export default function ToolkitApp() {
  const [search, setSearch] = useState('');

  const filteredCategories = SKILL_CATEGORIES.map((cat) => {
    const matchingSkills = cat.skills.filter((s) => {
      const name = typeof s === 'string' ? s : s.name;
      return name.toLowerCase().includes(search.toLowerCase());
    });
    return { ...cat, skills: matchingSkills };
  }).filter((cat) => cat.skills.length > 0);

  return (
    <div className="retro-toolkit">
      <div className="retro-toolkit__header">
        <div>
          <h2 className="retro-toolkit__title">Skills & Technologies</h2>
          <p className="retro-toolkit__subtitle">Technical capabilities, systems & frameworks</p>
        </div>

        {/* Live Search Input */}
        <div className="retro-toolkit__search-box">
          <span className="retro-toolkit__search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search skills (e.g. Python, C++, React)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="retro-toolkit__search-input"
          />
          {search && (
            <button
              type="button"
              className="retro-toolkit__search-clear"
              onClick={() => setSearch('')}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Grid of Skill Categories */}
      <div className="retro-toolkit__grid">
        {filteredCategories.map((cat, idx) => {
          const catConfig = CATEGORY_COMPONENTS[cat.id] || {
            icon: CodeGlyphIcon,
            colorClass: 'retro-cat-icon--languages',
          };
          const IconComp = catConfig.icon;

          return (
            <div
              key={cat.id}
              className={`retro-toolkit-card retro-toolkit-card--${cat.id}`}
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <div className="retro-toolkit-card__header">
                <div className="retro-toolkit-card__title-group">
                  <span className={`retro-toolkit-card__glyph ${catConfig.colorClass}`}>
                    <IconComp />
                  </span>
                  <span className="retro-toolkit-card__label">{cat.label}</span>
                </div>
              </div>

              <ul className="retro-toolkit-card__list">
                {cat.skills.map((skill, sIdx) => {
                  const name = typeof skill === 'string' ? skill : skill.name;
                  const isLearning = typeof skill === 'object' && skill.status === 'learning';

                  return (
                    <li
                      key={name}
                      className="retro-toolkit-chip"
                      style={{ animationDelay: `${sIdx * 30}ms` }}
                    >
                      <span className="retro-toolkit-chip__name">{name}</span>
                      {isLearning && (
                        <span className="retro-toolkit-chip__badge">
                          <span className="retro-toolkit-chip__badge-led" />
                          Learning
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Summary Footer */}
      <div className="retro-toolkit__footer">
        <span className="retro-toolkit__footer-item">
          💡 Continuously Learning & Iterating
        </span>
      </div>
    </div>
  );
}
