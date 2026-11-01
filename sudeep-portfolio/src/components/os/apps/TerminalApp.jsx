import { useState, useRef, useEffect, useCallback } from 'react';
import {
  ABOUT_TEXT,
  SKILL_CATEGORIES,
  PROJECTS,
  EDUCATION,
  EXPERIENCES,
  SITE_CONFIG,
  OS_NAME,
  OS_VERSION,
} from '../../../data/portfolioData.js';

/**
 * TerminalApp — Clean, authentic retro CRT terminal.
 * - Seamless direct typing (no white box or input border)
 * - Click anywhere inside terminal to focus
 * - Clean welcome message with "Type 'help' for available commands"
 * - Clear, brief, simple help output
 * - Direct command triggers for about, work, skills, journey, contact, resume, files
 */
export default function TerminalApp({ onOpenApp }) {
  const [lines, setLines] = useState([
    { type: 'system', text: `${OS_NAME || 'Sudeep OS'} Terminal [Version ${OS_VERSION || '2.0'}]` },
    { type: 'info', text: 'Type "help" to see available commands.' },
    { type: 'empty', text: '' },
  ]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const scrollParent = containerRef.current?.closest('.retro-window__body') || containerRef.current?.parentElement;
    if (scrollParent) {
      scrollParent.scrollTop = scrollParent.scrollHeight;
    }
  }, [lines]);

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const handleContainerClick = () => {
    inputRef.current?.focus({ preventScroll: true });
  };

  const executeCommand = useCallback(
    (raw) => {
      const trimmed = raw.trim();
      if (!trimmed) return;

      const parts = trimmed.split(/\s+/);
      const verb = parts[0].toLowerCase();
      const arg = parts.slice(1).join(' ').toLowerCase();

      const output = [{ type: 'command', text: `sudeep@os:~$ ${trimmed}` }];

      switch (verb) {
        case 'help':
          output.push({
            type: 'output',
            text: `Available Commands:
  about       - View bio & about Sudeep Mishra
  work        - View featured software engineering projects
  skills      - View technical skills & programming languages
  education   - View academic degrees & educational credentials
  experience  - View leadership roles & organizational experience
  contact     - View email, GitHub, and LinkedIn info
  resume      - Open or download resume (PDF)
  files       - Open the graphical File Manager
  clear       - Clear the terminal screen

Shell Utilities:
  ls        - List files in current directory
  pwd       - Print working directory
  whoami    - Print current user
  open <app>- Open specific window (e.g. "open education")`,
          });
          break;

        case 'about':
        case 'bio':
        case 'profile':
          if (onOpenApp) onOpenApp('profile');
          output.push({
            type: 'output',
            text: `Sudeep Mishra — Computer Engineering Student
Location: ${SITE_CONFIG.location}

${ABOUT_TEXT}

[Window opened: About Me]`,
          });
          break;

        case 'work':
        case 'projects':
          if (onOpenApp) onOpenApp('work');
          output.push({
            type: 'output',
            text: `Featured Projects:
${PROJECTS.map((p, i) => `  ${i + 1}. ${p.title} - ${p.description.slice(0, 75)}...`).join('\n')}

[Window opened: Projects]`,
          });
          break;

        case 'skills':
        case 'toolkit':
          if (onOpenApp) onOpenApp('toolkit');
          output.push({
            type: 'output',
            text: `Technical Skills:
${SKILL_CATEGORIES.map((c) => `  * ${c.label}: ${c.skills.map((s) => (typeof s === 'string' ? s : s.name)).join(', ')}`).join('\n')}

[Window opened: Skills]`,
          });
          break;

        case 'education':
          if (onOpenApp) onOpenApp('education');
          output.push({
            type: 'output',
            text: `Academic Education:
${EDUCATION.map((e) => `  * [${e.date}] ${e.degree} — ${e.institution}`).join('\n')}

[Window opened: Education]`,
          });
          break;

        case 'experience':
        case 'leadership':
          if (onOpenApp) onOpenApp('experience');
          output.push({
            type: 'output',
            text: `Leadership & Experience:
${EXPERIENCES.map((e) => `  * [${e.date}] ${e.role} — ${e.organization}`).join('\n')}

[Window opened: Experience]`,
          });
          break;

        case 'journey':
          if (onOpenApp) onOpenApp('education');
          output.push({
            type: 'output',
            text: `Education:
${EDUCATION.map((e) => `  * [${e.date}] ${e.degree} — ${e.institution}`).join('\n')}

[Window opened: Education]`,
          });
          break;

        case 'contact':
        case 'email':
          if (onOpenApp) onOpenApp('contact');
          output.push({
            type: 'output',
            text: `Contact Information:
  Email:    ${SITE_CONFIG.email}
  GitHub:   ${SITE_CONFIG.github}
  LinkedIn: ${SITE_CONFIG.linkedin}
  Location: ${SITE_CONFIG.location}

[Window opened: Contact Me]`,
          });
          break;

        case 'resume':
        case 'cv':
          if (onOpenApp) onOpenApp('resume');
          output.push({
            type: 'output',
            text: `Opening resume viewer (/resume.pdf)...`,
          });
          break;

        case 'files':
        case 'explorer':
          if (onOpenApp) onOpenApp('files');
          output.push({
            type: 'output',
            text: `Opening File Manager...`,
          });
          break;

        case 'whoami':
          output.push({
            type: 'output',
            text: `sudeep — Computer Engineering Student @ Kathmandu, Nepal`,
          });
          break;

        case 'pwd':
          output.push({
            type: 'output',
            text: `/home/sudeep`,
          });
          break;

        case 'ls':
          output.push({
            type: 'output',
            text: `About/   Projects/   Skills/   Education/   Experience/   Contact/   Resume.pdf`,
          });
          break;

        case 'open':
          if (arg === 'work' || arg === 'projects') {
            if (onOpenApp) onOpenApp('work');
            output.push({ type: 'output', text: `Opened Projects window.` });
          } else if (arg === 'about' || arg === 'profile') {
            if (onOpenApp) onOpenApp('profile');
            output.push({ type: 'output', text: `Opened About Me window.` });
          } else if (arg === 'skills' || arg === 'toolkit') {
            if (onOpenApp) onOpenApp('toolkit');
            output.push({ type: 'output', text: `Opened Skills window.` });
          } else if (arg === 'education') {
            if (onOpenApp) onOpenApp('education');
            output.push({ type: 'output', text: `Opened Education window.` });
          } else if (arg === 'experience') {
            if (onOpenApp) onOpenApp('experience');
            output.push({ type: 'output', text: `Opened Experience window.` });
          } else if (arg === 'journey') {
            if (onOpenApp) onOpenApp('education');
            output.push({ type: 'output', text: `Opened Education window.` });
          } else if (arg === 'contact') {
            if (onOpenApp) onOpenApp('contact');
            output.push({ type: 'output', text: `Opened Contact window.` });
          } else if (arg === 'resume' || arg === 'resume.pdf') {
            if (onOpenApp) onOpenApp('resume');
            output.push({ type: 'output', text: `Opened Resume window.` });
          } else if (arg === 'files') {
            if (onOpenApp) onOpenApp('files');
            output.push({ type: 'output', text: `Opened File Manager.` });
          } else {
            output.push({ type: 'error', text: `open: app not found: "${arg}". Try "help".` });
          }
          break;

        case 'clear':
          setLines([]);
          return;

        default:
          output.push({
            type: 'error',
            text: `Command not found: "${verb}". Type "help" to see available commands.`,
          });
      }

      setLines((prev) => [...prev, ...output]);
      setCmdHistory((prev) => [trimmed, ...prev]);
      setHistoryIdx(-1);
    },
    [onOpenApp]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = historyIdx + 1;
      if (cmdHistory[nextIdx] !== undefined) {
        setInput(cmdHistory[nextIdx]);
        setHistoryIdx(nextIdx);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = historyIdx - 1;
      if (nextIdx < 0) {
        setInput('');
        setHistoryIdx(-1);
      } else if (cmdHistory[nextIdx] !== undefined) {
        setInput(cmdHistory[nextIdx]);
        setHistoryIdx(nextIdx);
      }
    }
  };

  const quickPills = ['help', 'about', 'work', 'skills', 'education', 'experience', 'contact', 'resume', 'clear'];

  return (
    <div
      ref={containerRef}
      className="retro-terminal"
      onClick={handleContainerClick}
      role="region"
      aria-label="Interactive Terminal Console"
    >
      {/* Terminal Screen Scanlines */}
      <div className="retro-terminal__scanlines" aria-hidden="true" />

      {/* Output Log */}
      <div className="retro-terminal__log">
        {lines.map((line, i) => (
          <div
            key={i}
            className={`retro-terminal__line retro-terminal__line--${line.type}`}
          >
            {line.text}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Active Prompt Line — Completely transparent, direct typing, no white box */}
      <form onSubmit={handleSubmit} className="retro-terminal__prompt-line">
        <span className="retro-terminal__prompt-user">sudeep@os</span>
        <span className="retro-terminal__prompt-colon">:</span>
        <span className="retro-terminal__prompt-path">~</span>
        <span className="retro-terminal__prompt-symbol">$</span>
        <div className="retro-terminal__input-wrap">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="retro-terminal__direct-input"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck="false"
            aria-label="Terminal command"
          />
        </div>
      </form>

      {/* Quick Suggestion Pills */}
      <div className="retro-terminal__pills">
        <span className="retro-terminal__pills-label">Quick run:</span>
        {quickPills.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="retro-terminal__pill"
            onClick={(e) => {
              e.stopPropagation();
              executeCommand(cmd);
              inputRef.current?.focus({ preventScroll: true });
            }}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
