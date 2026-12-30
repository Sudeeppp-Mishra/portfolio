const RESUME_LINKS = [
  {
    label: 'Call +977 9864614400',
    href: 'tel:+9779864614400',
    external: false,
    style: { left: '33.57%', top: '7.54%', width: '12.43%', height: '1.43%' },
  },
  {
    label: 'Email contact.sudeepm@gmail.com',
    href: 'mailto:contact.sudeepm@gmail.com',
    external: false,
    style: { left: '49.34%', top: '7.54%', width: '19.69%', height: '1.43%' },
  },
  {
    label: 'Open mishra-sudeep.com.np',
    href: 'https://mishra-sudeep.com.np/',
    external: true,
    style: { left: '19.97%', top: '8.97%', width: '15.21%', height: '1.43%' },
  },
  {
    label: 'Open GitHub: Sudeeppp-Mishra',
    href: 'https://github.com/Sudeeppp-Mishra',
    external: true,
    style: { left: '37.34%', top: '8.97%', width: '19.77%', height: '1.43%' },
  },
  {
    label: 'Open LinkedIn: sudeeppp-mishra',
    href: 'https://linkedin.com/in/sudeeppp-mishra',
    external: true,
    style: { left: '60.06%', top: '8.97%', width: '22.16%', height: '1.43%' },
  },
  {
    label: 'Open TraceGov GitHub Repository',
    href: 'https://github.com/Sudeeppp-Mishra/TraceGov',
    external: true,
    style: { left: '44.73%', top: '26.44%', width: '6.26%', height: '1.37%' },
  },
  {
    label: 'Open LeafLens GitHub Repository',
    href: 'https://github.com/Sudeeppp-Mishra/LeafLens',
    external: true,
    style: { left: '40.48%', top: '34.85%', width: '6.26%', height: '1.72%' },
  },
];

/**
 * ResumeApp — Interactive resume viewer with crisp A4 page rendering,
 * clickable new-tab link overlays matching the PDF annotations,
 * and direct Open / Download PDF actions.
 */
export default function ResumeApp() {
  return (
    <div className="retro-resume">
      {/* Compact Retro Document Toolbar */}
      <div className="retro-resume__toolbar">
        <div className="retro-resume__meta">
          <span className="retro-resume__filename">📄 Sudeep_Mishra_Resume.pdf</span>
          <span className="retro-resume__filesize">175 KB · PDF / A4 · Clickable Links</span>
        </div>

        <div className="retro-resume__actions">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn retro-btn--coral retro-resume__action-btn"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <path d="M15 3h6v6" />
              <path d="M10 14L21 3" />
            </svg>
            <span>Open PDF</span>
          </a>

          <a
            href="/resume.pdf"
            download="Sudeep_Mishra_Resume.pdf"
            className="retro-btn retro-btn--teal retro-resume__action-btn"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Download</span>
          </a>
        </div>
      </div>

      {/* Scrollable A4 Resume Sheet with Native New-Tab Link Hotspots */}
      <div className="retro-resume__viewer-wrap">
        <div className="retro-resume__page">
          <img
            src="/images/resume-page-1.png"
            alt="Resume of Sudeep Mishra"
            className="retro-resume__page-img"
          />

          {RESUME_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="retro-resume__hotspot"
              style={link.style}
              title={link.label}
              aria-label={link.label}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
