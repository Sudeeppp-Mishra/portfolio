import { useState } from 'react';
import { SITE_CONFIG } from '../../../data/portfolioData.js';
import { MailIcon, GithubIcon, LinkedInIcon, MapPinIcon } from '../AppIcons.jsx';

/**
 * ContactApp — Communications Desk with direct email copying,
 * working external profiles, and a clean quick-message form.
 */
export default function ContactApp() {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const copyEmail = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    const subject = encodeURIComponent(`Portfolio Message from ${formState.name}`);
    const body = encodeURIComponent(
      `From: ${formState.name} (${formState.email})\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setFormSent(true);
  };

  return (
    <div className="retro-contact">
      <div className="retro-contact__header">
        <div>
          <h2 className="retro-contact__title">Get in Touch</h2>
          <p className="retro-contact__subtitle">Connect via email, professional profiles, or send a note directly</p>
        </div>
      </div>

      <div className="retro-contact__grid">
        {/* Left Side: Contact Channels */}
        <div className="retro-contact__channels">
          {/* Direct Email Card */}
          <div className="retro-contact-card retro-contact-card--email">
            <div className="retro-contact-card__main-row">
              <div className="retro-contact-card__icon-wrap">
                <MailIcon width={22} height={22} />
              </div>
              <div className="retro-contact-card__info">
                <span className="retro-contact-card__label">DIRECT EMAIL</span>
                <span className="retro-contact-card__value">{SITE_CONFIG.email}</span>
              </div>
            </div>
            <div className="retro-contact-card__actions">
              <button
                type="button"
                className="retro-contact-btn"
                onClick={copyEmail}
              >
                {copied ? '✓ Copied' : 'Copy Email'}
              </button>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="retro-contact-btn retro-contact-btn--primary"
              >
                Mail App →
              </a>
            </div>
          </div>

          {/* GitHub Card */}
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="retro-contact-card"
          >
            <div className="retro-contact-card__icon-wrap retro-contact-card__icon-wrap--teal">
              <GithubIcon width={22} height={22} />
            </div>
            <div className="retro-contact-card__info">
              <span className="retro-contact-card__label">GITHUB PROFILE</span>
              <span className="retro-contact-card__value">Sudeeppp-Mishra</span>
            </div>
            <span className="retro-contact-card__arrow">↗</span>
          </a>

          {/* LinkedIn Card */}
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="retro-contact-card"
          >
            <div className="retro-contact-card__icon-wrap retro-contact-card__icon-wrap--yellow">
              <LinkedInIcon width={22} height={22} />
            </div>
            <div className="retro-contact-card__info">
              <span className="retro-contact-card__label">LINKEDIN NETWORK</span>
              <span className="retro-contact-card__value">sudeeppp-mishra</span>
            </div>
            <span className="retro-contact-card__arrow">↗</span>
          </a>

          {/* Location Card */}
          <div className="retro-contact-card retro-contact-card--static">
            <div className="retro-contact-card__icon-wrap retro-contact-card__icon-wrap--sage">
              <MapPinIcon width={22} height={22} />
            </div>
            <div className="retro-contact-card__info">
              <span className="retro-contact-card__label">LOCATION / BASE</span>
              <span className="retro-contact-card__value">{SITE_CONFIG.location}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Quick Message Form */}
        <div className="retro-contact__form-panel">
          <div className="retro-contact__form-header">
            <span>SEND A MESSAGE</span>
            <span className="retro-contact__stamp">DIRECT INBOX</span>
          </div>

          {formSent ? (
            <div className="retro-contact__sent-box">
              <span className="retro-contact__sent-icon">📬</span>
              <h3>Message Triggered!</h3>
              <p>Your mail client has been opened with your prefilled message to Sudeep.</p>
              <button
                type="button"
                className="retro-btn retro-btn--teal"
                onClick={() => setFormSent(false)}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="retro-contact__form">
              <div className="retro-contact__field">
                <label htmlFor="contact-name">YOUR NAME</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="e.g. Jane Doe"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="retro-input"
                />
              </div>

              <div className="retro-contact__field">
                <label htmlFor="contact-email">YOUR EMAIL</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="retro-input"
                />
              </div>

              <div className="retro-contact__field">
                <label htmlFor="contact-msg">MESSAGE</label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  required
                  placeholder="Write your note or project inquiry here..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="retro-input retro-textarea"
                />
              </div>

              <button type="submit" className="retro-btn retro-btn--coral retro-contact__submit">
                <span>Send Message</span>
                <span>✉ →</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
