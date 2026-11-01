import { useState, useEffect, useRef } from 'react';
import { OS_NAME, OS_VERSION } from '../../data/portfolioData.js';
import RetroClockSidebar from './RetroClockSidebar.jsx';

/**
 * SystemBar — Retro top status bar with vintage 80s OS aesthetic.
 */
export default function SystemBar({
  activeAppTitle,
  crtScanlines,
  onToggleCrt,
  pcPower = true,
  onTogglePower,
  isFullscreen = false,
  onToggleFullscreen,
  onOpenApp,
  onCloseAllWindows,
  onOpenAboutWorkstation,
  openWindowsCount = 0,
  onRestart,
  onResetIcons,
}) {
  const [time, setTime] = useState(new Date());
  const [menuOpen, setMenuOpen] = useState(false);
  const [clockOpen, setClockOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const toggleMenu = () => {
    setMenuOpen((v) => !v);
  };

  const handleMenuItemClick = (action) => {
    setMenuOpen(false);
    if (typeof action === 'function') {
      action();
    }
  };

  const formatTime = (d) => {
    return d.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  const formatDate = (d) => {
    return d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <header className="retro-system-bar" role="banner">
      <div className="retro-system-bar__left">
        {/* Apple-style Sudeep Monogram Menu */}
        <div className="retro-system-bar__menu-container" ref={menuRef}>
          <button
            type="button"
            className={`retro-system-bar__logo-btn ${menuOpen ? 'retro-system-bar__logo-btn--open' : ''}`}
            onClick={toggleMenu}
            title="System Menu — Click for quick actions"
            aria-expanded={menuOpen}
            aria-haspopup="true"
          >
            <img src="/favicon.svg" alt="SM" width="32" height="32" className="retro-system-bar__pixel-logo" />
            <span className="retro-system-bar__os-name">{OS_NAME || 'Sudeep'}</span>
            <span className="retro-system-bar__caret" aria-hidden="true">▾</span>
          </button>

          {menuOpen && (
            <div className="retro-system-menu-dropdown" role="menu">
              {/* Header */}
              <div className="retro-menu-header">
                <img src="/favicon.svg" alt="SM" width="32" height="32" className="retro-menu-header-pixel" />
                <div>
                  <div className="retro-menu-title">Sudeep Mishra</div>
                  <div className="retro-menu-sub">Personal Workstation v{OS_VERSION}</div>
                </div>
              </div>

              {/* Group 1: About */}
              <button
                type="button"
                className="retro-menu-item"
                role="menuitem"
                onClick={() => handleMenuItemClick(onOpenAboutWorkstation)}
              >
                <span className="retro-menu-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="8" cy="8" r="6.5" />
                    <line x1="8" y1="7.5" x2="8" y2="11.5" />
                    <circle cx="8" cy="4.75" r="0.75" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <span className="retro-menu-label">About Sudeep Workstation</span>
                <span className="retro-menu-shortcut">⌥I</span>
              </button>

              <div className="retro-menu-divider" />

              {/* Group 2: Display (CRT, Fullscreen) */}
              <button
                type="button"
                className="retro-menu-item"
                role="menuitemcheckbox"
                aria-checked={crtScanlines}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleCrt?.();
                }}
              >
                <span className="retro-menu-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2.5" width="12" height="9" rx="1.5" />
                    <path d="M5 14h6M8 11.5v2.5" />
                    <line x1="4.5" y1="5.5" x2="11.5" y2="5.5" strokeWidth="1" strokeDasharray="1 1" />
                    <line x1="4.5" y1="8" x2="11.5" y2="8" strokeWidth="1" strokeDasharray="1 1" />
                  </svg>
                </span>
                <span className="retro-menu-label">CRT Scanlines</span>
                <span className={`retro-menu-tickbox ${crtScanlines ? 'retro-menu-tickbox--checked' : ''}`}>
                  {crtScanlines ? '✓' : ''}
                </span>
                <span className="retro-menu-shortcut">⌥C</span>
              </button>

              <button
                type="button"
                className="retro-menu-item"
                role="menuitem"
                onClick={() => handleMenuItemClick(onToggleFullscreen)}
              >
                <span className="retro-menu-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 5.5v-3h3M13.5 5.5v-3h-3M2.5 10.5v3h3M13.5 10.5v3h-3" />
                  </svg>
                </span>
                <span className="retro-menu-label">{isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}</span>
                <span className="retro-menu-shortcut">F11</span>
              </button>

              <div className="retro-menu-divider" />

              {/* Group 3: Windows & Desktop */}
              <button
                type="button"
                className={`retro-menu-item ${openWindowsCount === 0 ? 'retro-menu-item--disabled' : ''}`}
                role="menuitem"
                disabled={openWindowsCount === 0}
                onClick={() => openWindowsCount > 0 && handleMenuItemClick(onCloseAllWindows)}
                title={openWindowsCount === 0 ? 'No open windows to close' : 'Close all active windows'}
              >
                <span className="retro-menu-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="9" height="9" rx="1" />
                    <path d="M5 4V2.5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H11" />
                    <line x1="4.5" y1="8.5" x2="8.5" y2="8.5" />
                  </svg>
                </span>
                <span className="retro-menu-label">Close All Windows</span>
                <span className="retro-menu-shortcut">⌥W</span>
              </button>

              {onResetIcons && (
                <button
                  type="button"
                  className="retro-menu-item"
                  role="menuitem"
                  onClick={() => handleMenuItemClick(onResetIcons)}
                  title="Restore desktop icons to default clean 2-column layout"
                >
                  <span className="retro-menu-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="4" height="4" rx="1" />
                      <rect x="9" y="3" width="4" height="4" rx="1" />
                      <rect x="3" y="9" width="4" height="4" rx="1" />
                      <rect x="9" y="9" width="4" height="4" rx="1" />
                    </svg>
                  </span>
                  <span className="retro-menu-label">Reset Desktop Icons</span>
                  <span className="retro-menu-shortcut">⌥D</span>
                </button>
              )}

              <div className="retro-menu-divider" />

              {/* Group 4: Power / Session */}
              <button
                type="button"
                className="retro-menu-item"
                role="menuitemcheckbox"
                aria-checked={pcPower}
                onClick={() => handleMenuItemClick(onTogglePower)}
              >
                <span className="retro-menu-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 2.5v5M4.2 4.6a5.5 5.5 0 1 0 7.6 0" />
                  </svg>
                </span>
                <span className="retro-menu-label">PC: ON</span>
                <span className={`retro-menu-tickbox ${pcPower ? 'retro-menu-tickbox--checked' : ''}`}>
                  {pcPower ? '✓' : ''}
                </span>
                <span className="retro-menu-shortcut">⌥P</span>
              </button>

              <button
                type="button"
                className="retro-menu-item"
                role="menuitem"
                onClick={() => handleMenuItemClick(onRestart)}
              >
                <span className="retro-menu-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 8a5.5 5.5 0 1 1 1.6 3.9L2 14" />
                    <path d="M2 10.5v3.5h3.5" />
                  </svg>
                </span>
                <span className="retro-menu-label">Restart Workstation...</span>
                <span className="retro-menu-shortcut">⌥R</span>
              </button>

              <button
                type="button"
                className="retro-menu-item"
                role="menuitem"
                onClick={() => handleMenuItemClick(onTogglePower)}
              >
                <span className="retro-menu-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3.5" y="7" width="9" height="7" rx="1.5" />
                    <path d="M5.5 7V4.5a2.5 2.5 0 0 1 5 0V7" />
                  </svg>
                </span>
                <span className="retro-menu-label">Lock Screen (Standby)</span>
                <span className="retro-menu-shortcut">⌥L</span>
              </button>
            </div>
          )}
        </div>

        {pcPower && activeAppTitle && (
          <>
            <div className="retro-system-bar__divider" aria-hidden="true" />
            <span className="retro-system-bar__active-app">
              <span className="retro-system-bar__arrow">&gt;</span> {activeAppTitle}
            </span>
          </>
        )}
      </div>

      {/* Right side: Clickable Date & Clock → opens sidebar */}
      <div className="retro-system-bar__right">
        <button
          type="button"
          className={`retro-system-bar__clock-btn ${clockOpen ? 'retro-system-bar__clock-btn--open' : ''}`}
          onClick={() => setClockOpen((v) => !v)}
          title="Open Clock & Calendar"
          aria-expanded={clockOpen}
        >
          <span className="retro-system-bar__date">{formatDate(time)}</span>
          <span className="retro-system-bar__time">{formatTime(time)}</span>
        </button>
      </div>

      {/* Clock & Calendar Sidebar */}
      <RetroClockSidebar isOpen={clockOpen} onClose={() => setClockOpen(false)} />
    </header>
  );
}
