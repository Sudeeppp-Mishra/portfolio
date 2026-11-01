import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import {
  ABOUT_TEXT,
  SKILL_CATEGORIES,
  PROJECTS,
  EDUCATION,
  SITE_CONFIG,
} from '../data/portfolioData.js';
import RetroClickEffect from '../components/os/RetroClickEffect.jsx';
import '../styles/terminal.css';

const BOOT_SEQUENCE = [
  { text: 'SUDEEP-OS v1.2.0 (tty1)', delay: 80 },
  { text: 'Initializing kernel core components...', delay: 120 },
  { text: 'Mounting portfolio structures: /about, /skills, /projects, /education...', delay: 150 },
  { text: 'Syncing system configurations from siteConfig.js...', delay: 100 },
  { text: 'System boot successful. Launching interactive terminal.', delay: 150 },
  { text: 'Type "help" for a list of available commands, or "visual" to launch GUI.', delay: 120 },
  { text: '', delay: 0 }
];

function Terminal() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

  const [bootLines, setBootLines] = useState([]);
  const [isBooting, setIsBooting] = useState(true);
  const [history, setHistory] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isMobile, setIsMobile] = useState(false);

  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);
  const bootTimers = useRef([]);

  // Check mobile viewport
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Redirection checks & local preference
  useEffect(() => {
    // Override via query parameter (e.g. ?mode=terminal)
    const modeParam = searchParams.get('mode');
    if (modeParam === 'terminal') {
      localStorage.setItem('portfolio-mode', 'terminal');
      return;
    }

    const savedMode = localStorage.getItem('portfolio-mode');
    if (savedMode === 'visual') {
      navigate('/');
    }
  }, [navigate, searchParams]);

  // Run Boot Sequence
  useEffect(() => {
    if (shouldReduceMotion) {
      setBootLines(BOOT_SEQUENCE.map(s => s.text));
      setIsBooting(false);
      return;
    }

    let currentTimerIdx = 0;

    const runBootStep = (idx) => {
      if (idx >= BOOT_SEQUENCE.length) {
        setIsBooting(false);
        return;
      }
      const item = BOOT_SEQUENCE[idx];
      const timer = setTimeout(() => {
        setBootLines(prev => [...prev, item.text]);
        runBootStep(idx + 1);
      }, item.delay);
      bootTimers.current.push(timer);
    };

    runBootStep(0);

    return () => {
      bootTimers.current.forEach(clearTimeout);
    };
  }, [shouldReduceMotion]);

  // Scroll to bottom on updates
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [bootLines, history, isBooting]);

  // Auto-focus input on terminal click
  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  const skipBoot = () => {
    bootTimers.current.forEach(clearTimeout);
    setBootLines(BOOT_SEQUENCE.map(s => s.text));
    setIsBooting(false);
  };

  const executeCommand = (cmd) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    const parts = trimmed.split(' ');
    const mainCommand = parts[0].toLowerCase();

    // Add command to history (input list)
    const newCmdHistory = [...cmdHistory, trimmed];
    setCmdHistory(newCmdHistory);
    setHistoryIndex(newCmdHistory.length);

    let outputElement = null;

    switch (mainCommand) {
      case 'help':
        outputElement = (
          <div>
            <p className="term-section-title">Available Commands:</p>
            <div className="term-command-row">
              <span className="term-accent-text">about</span>
              <span>Display bio information about Sudeep</span>
            </div>
            <div className="term-command-row">
              <span className="term-accent-text">skills</span>
              <span>List engineering skills grouped by category</span>
            </div>
            <div className="term-command-row">
              <span className="term-accent-text">projects</span>
              <span>View projects with descriptions and GitHub links</span>
            </div>
            <div className="term-command-row">
              <span className="term-accent-text">education</span>
              <span>Show academic background and timelines</span>
            </div>
            <div className="term-command-row">
              <span className="term-accent-text">contact</span>
              <span>Show contact channels and professional profile links</span>
            </div>
            <div className="term-command-row">
              <span className="term-accent-text">resume</span>
              <span>Trigger a download of Sudeep's PDF resume</span>
            </div>
            <div className="term-command-row">
              <span className="term-accent-text">clear</span>
              <span>Clear the terminal output history</span>
            </div>
            <div className="term-command-row">
              <span className="term-accent-text">visual</span>
              <span>Switch to the graphical portfolio view</span>
            </div>
          </div>
        );
        break;

      case 'about':
        outputElement = (
          <div>
            <p className="term-section-title">About Me</p>
            {ABOUT_TEXT.split('\n\n').map((para, i) => (
              <p key={i} style={{ marginBottom: '8px' }}>{para}</p>
            ))}
          </div>
        );
        break;

      case 'skills':
        outputElement = (
          <div>
            <p className="term-section-title">Skills & Technologies</p>
            <ul className="term-list">
              {SKILL_CATEGORIES.map((cat) => (
                <li key={cat.id} className="term-list-item">
                  <span className="term-accent-text">{cat.label}: </span>
                  {cat.skills.map((s, idx) => {
                    const name = typeof s === 'string' ? s : s.name;
                    const isLearning = typeof s === 'object' && s.status === 'learning';
                    return (
                      <span key={name}>
                        {name}
                        {isLearning && <span className="term-sub-accent"> (learning)</span>}
                        {idx < cat.skills.length - 1 ? ', ' : ''}
                      </span>
                    );
                  })}
                </li>
              ))}
            </ul>
          </div>
        );
        break;

      case 'projects':
        outputElement = (
          <div>
            <p className="term-section-title">Selected Projects</p>
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="term-project-card">
                <div className="term-project-title">{proj.title}</div>
                <div style={{ margin: '4px 0', fontSize: '0.92rem' }}>{proj.description}</div>
                <div style={{ fontSize: '0.85rem' }}>
                  <span className="term-accent-text">Stack:</span> {proj.tech.join(', ')}
                </div>
                {proj.githubUrl && (
                  <div style={{ marginTop: '6px' }}>
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="term-link"
                    >
                      View Source code (GitHub) →
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        );
        break;

      case 'education':
        outputElement = (
          <div>
            <p className="term-section-title">Education Timeline</p>
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="term-edu-card">
                <div className="term-edu-inst">
                  {edu.institution} <span className="term-edu-date">({edu.date})</span>
                </div>
                <div style={{ fontWeight: '500', fontSize: '0.95rem' }}>{edu.degree}</div>
                {edu.subtitle && <div className="term-sub-accent" style={{ fontSize: '0.85rem' }}>{edu.subtitle}</div>}
                <p style={{ margin: '4px 0', fontSize: '0.9rem' }}>{edu.detail}</p>
                {edu.highlights && edu.highlights.length > 0 && (
                  <div className="term-edu-highlights">
                    {edu.highlights.map((hl) => (
                      <span key={hl} className="term-edu-tag">
                        {hl}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        outputElement = (
          <div>
            <p className="term-section-title">Get in Touch</p>
            <div className="term-contact-list">
              <div>
                <span className="term-accent-text">Email:</span>{' '}
                <a href={`mailto:${SITE_CONFIG.email}`} className="term-link">
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div>
                <span className="term-accent-text">GitHub:</span>{' '}
                <a href={SITE_CONFIG.github} target="_blank" rel="noopener noreferrer" className="term-link">
                  {SITE_CONFIG.github}
                </a>
              </div>
              <div>
                <span className="term-accent-text">LinkedIn:</span>{' '}
                <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer" className="term-link">
                  {SITE_CONFIG.linkedin}
                </a>
              </div>
              <div>
                <span className="term-accent-text">Location:</span> {SITE_CONFIG.location}
              </div>
            </div>
          </div>
        );
        break;

      case 'resume':
        // programmatically trigger resume download
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        outputElement = (
          <div>
            <p>Initiating download of <span className="term-accent-text">resume.pdf</span>...</p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'visual':
      case 'gui':
      case 'desktop':
        localStorage.setItem('portfolio-mode', 'visual');
        navigate('/');
        return;

      default:
        outputElement = (
          <div className="terminal-line__output--error">
            sudeep-os: command not found: "{mainCommand}". Type "help" to see available commands.
          </div>
        );
    }

    setHistory((prev) => [...prev, { command: trimmed, output: outputElement }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(inputValue);
    setInputValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInputValue(cmdHistory[nextIdx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = historyIndex + 1;
      if (nextIdx >= cmdHistory.length) {
        setHistoryIndex(cmdHistory.length);
        setInputValue('');
      } else {
        setHistoryIndex(nextIdx);
        setInputValue(cmdHistory[nextIdx]);
      }
    }
  };

  const handleVisualTransition = () => {
    localStorage.setItem('portfolio-mode', 'visual');
    navigate('/');
  };

  return (
    <div className="terminal-page" onClick={handleTerminalClick}>
      <div className="terminal-page__crt-glow" />

      <header className="terminal-header">
        <span className="terminal-header__title">sudeepmishra@terminal:~$</span>
        <button onClick={handleVisualTransition} className="terminal-header__action">
          Visual Mode &rarr;
        </button>
      </header>

      <main className="terminal-body" aria-label="Terminal display screen">
        {/* Mobile quick-pass view */}
        {isMobile && (
          <div className="terminal-mobile-banner">
            <h3 className="terminal-mobile-banner__title">💡 Mobile Optimization</h3>
            <p className="terminal-mobile-banner__desc">
              Typing commands on mobile keyboards can be slow. Tap below to launch the graphical portfolio.
            </p>
            <button onClick={handleVisualTransition} className="terminal-mobile-banner__btn">
              Explore Visual Site
            </button>
          </div>
        )}

        {/* Skip Animation control */}
        {isBooting && (
          <button className="term-skip-boot" onClick={skipBoot}>
            Skip boot sequence [Press Enter or click here]
          </button>
        )}

        {/* Log / History */}
        <div className="terminal-history" aria-live="polite" aria-relevant="additions">
          {/* Boot log lines */}
          {bootLines.map((line, i) => (
            <div key={`boot-${i}`} className="terminal-line">
              <span className="terminal-line__output--system">{line}</span>
            </div>
          ))}

          {/* Interactive history */}
          {!isBooting &&
            history.map((item, i) => (
              <div key={`history-${i}`} className="terminal-history-item">
                <div className="terminal-line">
                  <span className="terminal-prompt-prefix">visitor@sudeepmishra:~$</span>{' '}
                  <span className="terminal-line__command-input">{item.command}</span>
                </div>
                {item.output && <div className="terminal-line__output">{item.output}</div>}
              </div>
            ))}
        </div>

        {/* Input prompt */}
        {!isBooting && (
          <form onSubmit={handleSubmit} className="terminal-prompt-container">
            <span className="terminal-prompt-prefix">visitor@sudeepmishra:~$</span>
            <div className="terminal-input-wrapper">
              <input
                ref={inputRef}
                type="text"
                className="terminal-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
                autoComplete="off"
                autoCapitalize="none"
                spellCheck="false"
                aria-label="Terminal command prompt input"
              />
            </div>
          </form>
        )}

        <div ref={terminalEndRef} />
      </main>

      <footer className="terminal-footer">
        <span>
          Type 'visual' or{' '}
          <button onClick={handleVisualTransition} className="terminal-footer__link">
            click here
          </button>{' '}
          to enter the visual site &rarr;
        </span>
      </footer>

      {/* Retro Phosphor Click Feedback Sparkle */}
      <RetroClickEffect />
    </div>
  );
}

export default Terminal;
