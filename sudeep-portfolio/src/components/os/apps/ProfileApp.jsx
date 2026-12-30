import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ABOUT_TEXT, HERO_INTRO, SITE_CONFIG } from '../../../data/portfolioData.js';
import { MapPinIcon, GithubIcon, LinkedInIcon, InstagramIcon } from '../AppIcons.jsx';

/**
 * ProfileApp — About Me viewer with bigger profile photo and
 * an interactive click-to-expand lightbox viewer.
 */
export default function ProfileApp() {
  const [showEnlargedPhoto, setShowEnlargedPhoto] = useState(false);

  useEffect(() => {
    if (!showEnlargedPhoto) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setShowEnlargedPhoto(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showEnlargedPhoto]);

  return (
    <div className="app-profile">
      {/* Profile Header */}
      <div className="app-profile__header">
        {/* Interactive Clickable Photo */}
        <div
          className="app-profile__photo-wrap"
          onClick={() => setShowEnlargedPhoto(true)}
          role="button"
          tabIndex={0}
          title="Click to view high-resolution photo"
          aria-label="Portrait of Sudeep Mishra — Click to enlarge"
          onKeyDown={(e) => e.key === 'Enter' && setShowEnlargedPhoto(true)}
        >
          <img
            src="/images/profile.jpeg"
            alt="Portrait of Sudeep Mishra"
            className="app-profile__photo"
          />
          <span className="app-profile__photo-zoom-badge">
            <span aria-hidden="true">🔍</span> Enlarge
          </span>
        </div>

        <div className="app-profile__info">
          <h2 className="app-profile__name">Sudeep Mishra</h2>
          <p className="app-profile__role">Computer Engineering Student</p>
          <p className="app-profile__location">
            <MapPinIcon width={14} height={14} />
            <span>{SITE_CONFIG.location}</span>
          </p>
          <div className="app-profile__links">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="app-profile__social"
              aria-label="GitHub Profile"
            >
              <GithubIcon width={16} height={16} /> GitHub
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="app-profile__social"
              aria-label="LinkedIn Profile"
            >
              <LinkedInIcon width={16} height={16} /> LinkedIn
            </a>
            <a
              href={SITE_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="app-profile__social"
              aria-label="Instagram Profile"
            >
              <InstagramIcon width={16} height={16} /> Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Bio Body */}
      <div className="app-profile__bio">
        <p className="app-profile__intro">{HERO_INTRO}</p>
        <div className="app-profile__separator" />
        {ABOUT_TEXT.split('\n\n').map((paragraph, i) => (
          <p key={i} className="app-profile__paragraph">{paragraph}</p>
        ))}
      </div>

      {/* Enlarged Photo Modal / Lightbox — portaled to body to escape window transform/overflow */}
      {showEnlargedPhoto &&
        createPortal(
          <div
            className="retro-photo-modal-overlay"
            onClick={() => setShowEnlargedPhoto(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo Viewer"
          >
            <div
              className="retro-photo-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="retro-photo-modal-header">
                <div className="retro-photo-modal-title">
                  <span>🖼️</span>
                  <span>SUDEEP_MISHRA_PORTRAIT.JPG</span>
                </div>
                <button
                  type="button"
                  className="retro-photo-modal-close"
                  onClick={() => setShowEnlargedPhoto(false)}
                  aria-label="Close photo viewer"
                  title="Close (Esc)"
                >
                  ✕
                </button>
              </div>

              <div className="retro-photo-modal-img-container">
                <img
                  src="/images/profile.jpeg"
                  alt="Portrait of Sudeep Mishra (High Resolution View)"
                  className="retro-photo-modal-img"
                />
              </div>

              <div className="retro-photo-modal-footer">
                <span className="retro-photo-modal-caption">Sudeep Mishra · Computer Engineering</span>
                <span className="retro-photo-modal-badge">JPG · RGB</span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
