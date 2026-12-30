import { useState, useRef } from 'react';
import { SITE_CONFIG } from '../../../data/portfolioData.js';
import { MailIcon, GithubIcon, LinkedInIcon, InstagramIcon } from '../AppIcons.jsx';

const FORMSPREE_ENDPOINT = (
  import.meta.env.VITE_FORMSPREE_ENDPOINT || '[MY_FORMSPREE_ENDPOINT]'
).trim();

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * ContactApp — Retro Linux-style mail composer (`Contact.me`)
 * styled with a vintage airmail dispatch strip, crisp monospace
 * envelope headers, Formspree integration, and social shortcuts.
 */
export default function ContactApp() {
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const submittingRef = useRef(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFieldChange = (field) => (e) => {
    const value = e.target.value;
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === 'error') {
      setStatus('idle');
      setFeedbackMsg('');
    }
  };

  const validateForm = () => {
    const errors = {};
    const name = formState.name.trim();
    const email = formState.email.trim();
    const subject = formState.subject.trim();
    const message = formState.message.trim();

    if (!name) errors.name = 'Name is required.';
    if (!email) {
      errors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = 'Enter a valid email address.';
    }
    if (!subject) errors.subject = 'Subject is required.';
    if (!message) {
      errors.message = 'Message is required.';
    } else if (message.length < 5) {
      errors.message = 'Please write at least a few words.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current || status === 'submitting') return;
    if (!validateForm()) return;

    if (
      !FORMSPREE_ENDPOINT ||
      FORMSPREE_ENDPOINT === '[MY_FORMSPREE_ENDPOINT]' ||
      !FORMSPREE_ENDPOINT.startsWith('http')
    ) {
      setStatus('error');
      setFeedbackMsg(
        'Mail relay is not configured yet (VITE_FORMSPREE_ENDPOINT). Please use Email, GitHub, or LinkedIn below.'
      );
      return;
    }

    submittingRef.current = true;
    setStatus('submitting');
    setFeedbackMsg('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          subject: formState.subject.trim(),
          message: formState.message.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const apiError =
          data?.errors?.map((err) => err.message).join(' ') ||
          data?.error ||
          `Failed to send message (HTTP ${response.status}).`;
        throw new Error(apiError);
      }

      setFormState(INITIAL_FORM);
      setFieldErrors({});
      setStatus('success');
      setFeedbackMsg('Your message has been delivered to Sudeep’s inbox.');
    } catch (err) {
      setStatus('error');
      setFeedbackMsg(
        err?.message || 'Network error while sending message. Please try again.'
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const statusLabel =
    status === 'submitting'
      ? 'SENDING...'
      : status === 'success'
      ? 'SENT'
      : status === 'error'
      ? 'ERROR'
      : 'MAILBOX ONLINE';

  return (
    <div className="retro-contact">
      {/* Header matching EducationApp / ExperienceApp */}
      <div className="retro-contact__header">
        <div>
          <h2 className="retro-contact__title">Compose Mail</h2>
          <p className="retro-contact__subtitle">
            Send a direct message to my inbox or reach out via socials
          </p>
        </div>
        <span className={`retro-contact__status-pill retro-contact__status-pill--${status}`}>
          <span className="retro-contact__status-dot" aria-hidden="true" />
          {statusLabel}
        </span>
      </div>

      {/* Social Contact Shortcuts (above composer) */}
      <div className="retro-contact__shortcuts" role="navigation" aria-label="Social contact shortcuts">
        <a
          href={`mailto:${SITE_CONFIG.email}`}
          className="retro-contact__shortcut"
          title={`Email ${SITE_CONFIG.email}`}
        >
          <span className="retro-contact__shortcut-icon retro-contact__shortcut-icon--coral">
            <MailIcon width={14} height={14} />
          </span>
          <span className="retro-contact__shortcut-text">Email</span>
        </a>

        <a
          href={SITE_CONFIG.github}
          target="_blank"
          rel="noopener noreferrer"
          className="retro-contact__shortcut"
          title="GitHub: Sudeeppp-Mishra"
        >
          <span className="retro-contact__shortcut-icon retro-contact__shortcut-icon--teal">
            <GithubIcon width={14} height={14} />
          </span>
          <span className="retro-contact__shortcut-text">GitHub ↗</span>
        </a>

        <a
          href={SITE_CONFIG.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="retro-contact__shortcut"
          title="LinkedIn: sudeeppp-mishra"
        >
          <span className="retro-contact__shortcut-icon retro-contact__shortcut-icon--yellow">
            <LinkedInIcon width={14} height={14} />
          </span>
          <span className="retro-contact__shortcut-text">LinkedIn ↗</span>
        </a>

        <a
          href={SITE_CONFIG.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="retro-contact__shortcut"
          title="Instagram: @sudeep.mishra_"
        >
          <span className="retro-contact__shortcut-icon retro-contact__shortcut-icon--sage">
            <InstagramIcon width={14} height={14} />
          </span>
          <span className="retro-contact__shortcut-text">Instagram ↗</span>
        </a>
      </div>

      {/* Vintage Airmail / Linux Mailer Card */}
      <div className="retro-contact__composer">
        {/* Classic Airmail Stripe */}
        <div className="retro-contact__airmail-bar" aria-hidden="true" />

        {/* Envelope Header Row */}
        <div className="retro-contact__to-strip">
          <div className="retro-contact__to-left">
            <span className="retro-contact__to-tag">TO</span>
            <span className="retro-contact__to-addr">{SITE_CONFIG.email}</span>
          </div>
          <div className="retro-contact__to-actions">
            <button
              type="button"
              className="retro-contact-btn"
              onClick={copyEmail}
              title="Copy email address"
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        </div>

        {status === 'success' ? (
          <div className="retro-contact__sent-box" role="status" aria-live="polite">
            <div className="retro-contact__sent-stamp">POSTMARKED · DELIVERED</div>
            <span className="retro-contact__sent-icon" aria-hidden="true">📬</span>
            <h3 className="retro-contact__sent-title">Message Dispatched!</h3>
            <p className="retro-contact__sent-desc">{feedbackMsg}</p>
            <button
              type="button"
              className="retro-btn retro-btn--teal"
              onClick={() => {
                setStatus('idle');
                setFeedbackMsg('');
              }}
            >
              Write Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="retro-contact__form" noValidate>
            {status === 'error' && feedbackMsg && (
              <div className="retro-contact__alert" role="alert">
                <span aria-hidden="true">⚠</span>
                <span>{feedbackMsg}</span>
              </div>
            )}

            <div className="retro-contact__row">
              <div className="retro-contact__field">
                <label htmlFor="contact-name">
                  Name <span className="retro-contact__req">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  disabled={status === 'submitting'}
                  placeholder="Jane Doe"
                  value={formState.name}
                  onChange={handleFieldChange('name')}
                  aria-invalid={Boolean(fieldErrors.name)}
                  className={`retro-input retro-contact__input ${fieldErrors.name ? 'retro-input--error' : ''}`}
                />
                {fieldErrors.name && (
                  <span className="retro-contact__field-err">{fieldErrors.name}</span>
                )}
              </div>

              <div className="retro-contact__field">
                <label htmlFor="contact-email">
                  Email <span className="retro-contact__req">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  disabled={status === 'submitting'}
                  placeholder="jane@example.com"
                  value={formState.email}
                  onChange={handleFieldChange('email')}
                  aria-invalid={Boolean(fieldErrors.email)}
                  className={`retro-input retro-contact__input ${fieldErrors.email ? 'retro-input--error' : ''}`}
                />
                {fieldErrors.email && (
                  <span className="retro-contact__field-err">{fieldErrors.email}</span>
                )}
              </div>
            </div>

            <div className="retro-contact__field">
              <label htmlFor="contact-subject">
                Subject <span className="retro-contact__req">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                disabled={status === 'submitting'}
                placeholder="Project inquiry, collaboration, or hello..."
                value={formState.subject}
                onChange={handleFieldChange('subject')}
                aria-invalid={Boolean(fieldErrors.subject)}
                className={`retro-input retro-contact__input ${fieldErrors.subject ? 'retro-input--error' : ''}`}
              />
              {fieldErrors.subject && (
                <span className="retro-contact__field-err">{fieldErrors.subject}</span>
              )}
            </div>

            <div className="retro-contact__field retro-contact__field--message">
              <label htmlFor="contact-msg">
                Message <span className="retro-contact__req">*</span>
              </label>
              <textarea
                id="contact-msg"
                name="message"
                rows={3}
                required
                disabled={status === 'submitting'}
                placeholder="Write your message here..."
                value={formState.message}
                onChange={handleFieldChange('message')}
                aria-invalid={Boolean(fieldErrors.message)}
                className={`retro-input retro-textarea retro-contact__textarea ${fieldErrors.message ? 'retro-input--error' : ''}`}
              />
              {fieldErrors.message && (
                <span className="retro-contact__field-err">{fieldErrors.message}</span>
              )}
            </div>

            <div className="retro-contact__form-actions">
              <span className="retro-contact__hint">
                📍 {SITE_CONFIG.location}
              </span>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="retro-btn retro-btn--coral retro-contact__submit"
              >
                <MailIcon width={15} height={15} />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                <span aria-hidden="true">{status === 'submitting' ? '⏳' : '→'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
