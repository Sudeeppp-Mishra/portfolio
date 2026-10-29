/**
 * ResumeApp — Styled retro curriculum vitae viewer & downloader
 * with document stats, clear actions, and retro print framing.
 */
export default function ResumeApp() {
  return (
    <div className="retro-resume">
      <div className="retro-resume__header">
        <div>
          <h2 className="retro-resume__title">Curriculum Vitae</h2>
          <p className="retro-resume__subtitle">Official Resume & Qualifications · PDF Document</p>
        </div>

        <div className="retro-resume__badge">
          <span className="retro-resume__badge-dot" />
          <span>VERIFIED 2026</span>
        </div>
      </div>

      {/* Retro Document Preview Card */}
      <div className="retro-resume__card">
        <div className="retro-resume__card-top">
          <div className="retro-resume__meta">
            <span className="retro-resume__filename">📄 Sudeep_Mishra_Resume.pdf</span>
            <span className="retro-resume__filesize">142 KB · 1 Page · Standard Format</span>
          </div>
          <span className="retro-resume__doc-tag">PDF / A4</span>
        </div>

        <div className="retro-resume__summary-box">
          <h3 className="retro-resume__doc-title">Sudeep Mishra</h3>
          <p className="retro-resume__doc-subtitle">Computer Engineering Student · Software Developer</p>
          <div className="retro-resume__highlights">
            <span className="retro-resume__highlight-chip">✦ Python & PyTorch</span>
            <span className="retro-resume__highlight-chip">✦ Java & Swing</span>
            <span className="retro-resume__highlight-chip">✦ Web & Modern React</span>
            <span className="retro-resume__highlight-chip">✦ Hardware & Embedded Logic</span>
          </div>
        </div>

        <div className="retro-resume__actions">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn retro-btn--coral"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <path d="M15 3h6v6" />
              <path d="M10 14L21 3" />
            </svg>
            <span>Open in New Browser Tab</span>
          </a>

          <a
            href="/resume.pdf"
            download="Sudeep_Mishra_Resume.pdf"
            className="retro-btn retro-btn--teal"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Download PDF Document</span>
          </a>
        </div>
      </div>
    </div>
  );
}
