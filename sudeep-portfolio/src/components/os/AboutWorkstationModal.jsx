import { useState, useEffect } from 'react';
import { SITE_CONFIG } from '../../data/portfolioData.js';

/**
 * AboutWorkstationModal — Authentic "About This Workstation" system dialog
 * matching classic macOS / IRIX / Sun Microsystems system information boxes.
 * Features:
 * - High-contrast Sudeep monogram medallion with ambient amber glow
 * - Real hardware telemetry (cores, memory, resolution, session uptime)
 * - Operator engineering credentials & social links
 * - Close button and backdrop dismiss
 */
export default function AboutWorkstationModal({ isOpen, onClose }) {
  const [uptimeSeconds, setUptimeSeconds] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setUptimeSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formatUptime = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    if (mins === 0) return `${secs}s`;
    return `${mins}m ${String(secs).padStart(2, '0')}s`;
  };

  const screenRes =
    typeof window !== 'undefined' && window.screen
      ? `${window.screen.width} × ${window.screen.height}`
      : null;

  return (
    <div
      className="retro-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="About Sudeep Workstation"
    >
      <div
        className="retro-about-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title Bar */}
        <div className="retro-about-modal__titlebar">
          <span className="retro-about-modal__title">About Sudeep Workstation</span>
          <button
            type="button"
            className="retro-about-modal__close-btn"
            onClick={onClose}
            aria-label="Close dialog"
            title="Close (Esc)"
          >
            ×
          </button>
        </div>

        {/* Modal Body */}
        <div className="retro-about-modal__body">
          {/* Logo pixel badge */}
          <div className="retro-about-modal__emblem-frame">
            <img
              src="/favicon.svg"
              alt="SM"
              width="52"
              height="52"
              className="retro-about-modal__emblem-pixel"
            />
          </div>

          <h2 className="retro-about-modal__headline">SUDEEP WORKSTATION</h2>
          <div className="retro-about-modal__version">
            Personal Desktop OS • Version {SITE_CONFIG.version} (Build {SITE_CONFIG.build})
          </div>

          {/* Specs Table */}
          <div className="retro-about-modal__specs">
            <div className="retro-about-spec-row">
              <span className="retro-spec-label">Operator:</span>
              <span className="retro-spec-val">{SITE_CONFIG.author || 'Sudeep Mishra'}</span>
            </div>
            <div className="retro-about-spec-row">
              <span className="retro-spec-label">Education:</span>
              <span className="retro-spec-val">B.E. Computer Engineering</span>
            </div>
            <div className="retro-about-spec-row">
              <span className="retro-spec-label">Location:</span>
              <span className="retro-spec-val">{SITE_CONFIG.location}</span>
            </div>
            {screenRes && (
              <div className="retro-about-spec-row">
                <span className="retro-spec-label">Display:</span>
                <span className="retro-spec-val">{screenRes}</span>
              </div>
            )}
            <div className="retro-about-spec-row">
              <span className="retro-spec-label">Session Uptime:</span>
              <span className="retro-spec-val retro-spec-val--green">{formatUptime(uptimeSeconds)}</span>
            </div>
          </div>

          {/* Philosophy Motto */}
          <p className="retro-about-modal__motto">
            "Engineering at the intersection of hardware logic, systems programming, and modern software craft."
          </p>

          {/* Social Quick Links */}
          <div className="retro-about-modal__links">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="retro-about-link-btn"
            >
              GitHub ↗
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="retro-about-link-btn"
            >
              LinkedIn ↗
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="retro-about-link-btn"
            >
              Email ✉
            </a>
          </div>

          {/* OK Button */}
          <div className="retro-about-modal__actions">
            <button
              type="button"
              className="retro-about-modal__ok-btn"
              onClick={onClose}
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
