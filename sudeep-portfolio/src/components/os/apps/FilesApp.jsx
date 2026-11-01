import { useState } from 'react';
import {
  PROJECTS,
  SKILL_CATEGORIES,
  EDUCATION,
  EXPERIENCES,
  SITE_CONFIG,
  ABOUT_TEXT,
} from '../../../data/portfolioData.js';
import {
  FolderIcon,
  FileIcon,
  PdfIcon,
  ChevronLeftIcon,
  HomeIcon,
} from '../AppIcons.jsx';

/**
 * FilesApp — A fully functioning retro File Manager.
 * - Single click navigation (intuitive web behavior)
 * - Breadcrumb path navigation
 * - Direct app launch when opening file
 * - File preview card on selection
 * - Retro Norton / Amiga / Macintosh System 6 aesthetic
 */

const SIDEBAR_LOCATIONS = [
  { id: 'home', label: 'Home', path: '/home/sudeep' },
  { id: 'projects', label: 'Projects', path: '/home/sudeep/Projects' },
  { id: 'skills', label: 'Skills', path: '/home/sudeep/Skills' },
  { id: 'education', label: 'Education', path: '/home/sudeep/Education' },
  { id: 'experience', label: 'Experience', path: '/home/sudeep/Experience' },
  { id: 'contact', label: 'Contact', path: '/home/sudeep/Contact' },
  { id: 'docs', label: 'Documents', path: '/home/sudeep/Documents' },
];

function getFilesForPath(path) {
  switch (path) {
    case '/home/sudeep':
      return [
        { id: 'f-about', name: 'About_Me.txt', type: 'text', size: '2.4 KB', action: 'profile', desc: 'Personal background & engineering focus' },
        { id: 'f-projects', name: 'Projects', type: 'folder', path: '/home/sudeep/Projects', size: '3 items', desc: 'Directory of software projects' },
        { id: 'f-skills', name: 'Skills', type: 'folder', path: '/home/sudeep/Skills', size: '4 categories', desc: 'Tech stack & programming tools' },
        { id: 'f-education', name: 'Education', type: 'folder', path: '/home/sudeep/Education', size: `${EDUCATION.length} records`, desc: 'Academic credentials & degrees' },
        { id: 'f-experience', name: 'Experience', type: 'folder', path: '/home/sudeep/Experience', size: `${EXPERIENCES.length} roles`, desc: 'Student leadership & activities' },
        { id: 'f-contact', name: 'Contact', type: 'folder', path: '/home/sudeep/Contact', size: '4 channels', desc: 'Contact details & socials' },
        { id: 'f-docs', name: 'Documents', type: 'folder', path: '/home/sudeep/Documents', size: '1 item', desc: 'PDFs & documents' },
        { id: 'f-resume', name: 'Resume_2026.pdf', type: 'pdf', size: '142 KB', action: 'resume', desc: 'Official Curriculum Vitae PDF' },
      ];

    case '/home/sudeep/Projects':
      return PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        name: `${p.title}.app`,
        type: 'app',
        size: '12.8 MB',
        action: 'work',
        projectData: p,
        desc: p.description,
        tech: p.tech,
      }));

    case '/home/sudeep/Skills':
      return SKILL_CATEGORIES.map((c) => ({
        id: `cat-${c.id}`,
        name: `${c.label}.json`,
        type: 'data',
        size: `${c.skills.length * 120} B`,
        action: 'toolkit',
        desc: `Technologies: ${c.skills.map((s) => (typeof s === 'string' ? s : s.name)).join(', ')}`,
      }));

    case '/home/sudeep/Education':
      return EDUCATION.map((e) => ({
        id: `edu-${e.id}`,
        name: `${e.institution.replace(/\s+/g, '_')}.log`,
        type: 'text',
        size: '1.8 KB',
        action: 'education',
        desc: `${e.degree} (${e.date})`,
      }));

    case '/home/sudeep/Experience':
      return EXPERIENCES.map((exp) => ({
        id: `exp-${exp.id}`,
        name: `${exp.role.replace(/\s+/g, '_')}_${exp.organization.replace(/\s+/g, '_')}.log`,
        type: 'text',
        size: '2.1 KB',
        action: 'experience',
        desc: `${exp.role} @ ${exp.organization} (${exp.date})`,
      }));

    case '/home/sudeep/Journey':
      return [
        {
          id: 'j-edu',
          name: 'Education.log',
          type: 'text',
          size: '1.8 KB',
          action: 'education',
          desc: EDUCATION.map((e) => `${e.degree} @ ${e.institution}`).join(' | '),
        },
        {
          id: 'j-exp',
          name: 'Experience.log',
          type: 'text',
          size: '2.1 KB',
          action: 'experience',
          desc: EXPERIENCES.map((e) => `${e.role} @ ${e.organization}`).join(' | '),
        },
      ];

    case '/home/sudeep/Contact':
      return [
        { id: 'c-mail', name: 'email.txt', type: 'text', size: '32 B', action: 'contact', desc: SITE_CONFIG.email },
        { id: 'c-gh', name: 'github.link', type: 'link', size: '45 B', action: 'contact', url: SITE_CONFIG.github, desc: 'GitHub Profile' },
        { id: 'c-li', name: 'linkedin.link', type: 'link', size: '52 B', action: 'contact', url: SITE_CONFIG.linkedin, desc: 'LinkedIn Profile' },
        { id: 'c-loc', name: 'location.txt', type: 'text', size: '18 B', action: 'contact', desc: SITE_CONFIG.location },
      ];

    case '/home/sudeep/Documents':
      return [
        { id: 'd-res', name: 'Resume_2026.pdf', type: 'pdf', size: '142 KB', action: 'resume', desc: 'Official Curriculum Vitae PDF' },
        { id: 'd-bio', name: 'Biography.txt', type: 'text', size: '1.2 KB', action: 'profile', desc: 'Short bio' },
      ];

    default:
      return [];
  }
}

export default function FilesApp({ onOpenApp }) {
  const [currentPath, setCurrentPath] = useState('/home/sudeep');
  const [history, setHistory] = useState(['/home/sudeep']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState(null);

  const navigateTo = (path) => {
    const nextHist = history.slice(0, historyIndex + 1);
    nextHist.push(path);
    setHistory(nextHist);
    setHistoryIndex(nextHist.length - 1);
    setCurrentPath(path);
    setSelectedItem(null);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      const idx = historyIndex - 1;
      setHistoryIndex(idx);
      setCurrentPath(history[idx]);
      setSelectedItem(null);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      const idx = historyIndex + 1;
      setHistoryIndex(idx);
      setCurrentPath(history[idx]);
      setSelectedItem(null);
    }
  };

  const handleItemClick = (item) => {
    setSelectedItem(item);
  };

  const handleItemOpen = (item) => {
    if (item.type === 'folder' && item.path) {
      navigateTo(item.path);
    } else if (item.action && onOpenApp) {
      onOpenApp(item.action);
    } else if (item.url) {
      window.open(item.url, '_blank');
    }
  };

  const items = getFilesForPath(currentPath);
  const pathParts = currentPath.split('/').filter(Boolean);

  const renderIcon = (item) => {
    switch (item.type) {
      case 'folder':
        return <FolderIcon width={24} height={24} />;
      case 'pdf':
        return <PdfIcon width={24} height={24} />;
      case 'app':
        return (
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
        );
      default:
        return <FileIcon width={24} height={24} />;
    }
  };

  return (
    <div className="retro-files">
      {/* Top Toolbar */}
      <div className="retro-files__toolbar">
        <div className="retro-files__nav-btns">
          <button
            type="button"
            className="retro-files__nav-btn"
            onClick={goBack}
            disabled={historyIndex <= 0}
            title="Go Back"
          >
            ◀
          </button>
          <button
            type="button"
            className="retro-files__nav-btn"
            onClick={goForward}
            disabled={historyIndex >= history.length - 1}
            title="Go Forward"
          >
            ▶
          </button>
        </div>

        {/* Breadcrumb Path */}
        <div className="retro-files__breadcrumbs">
          <span className="retro-files__path-prefix">PATH:</span>
          {pathParts.map((part, i) => {
            const partPath = '/' + pathParts.slice(0, i + 1).join('/');
            const isLast = i === pathParts.length - 1;
            return (
              <span key={partPath} className="retro-files__crumb-wrap">
                {i > 0 && <span className="retro-files__crumb-slash">/</span>}
                <button
                  type="button"
                  className={`retro-files__crumb ${isLast ? 'retro-files__crumb--active' : ''}`}
                  onClick={() => navigateTo(partPath)}
                >
                  {part}
                </button>
              </span>
            );
          })}
        </div>
      </div>

      {/* Main Container */}
      <div className="retro-files__body">
        {/* Sidebar Locations */}
        <aside className="retro-files__sidebar">
          <div className="retro-files__sidebar-header">PLACES</div>
          <div className="retro-files__sidebar-list">
            {SIDEBAR_LOCATIONS.map((loc) => {
              const isActive = currentPath === loc.path;
              return (
                <button
                  key={loc.id}
                  type="button"
                  className={`retro-files__sidebar-btn ${isActive ? 'retro-files__sidebar-btn--active' : ''}`}
                  onClick={() => navigateTo(loc.path)}
                >
                  <span className="retro-files__sidebar-icon">
                    {loc.id === 'home' ? <HomeIcon width={14} height={14} /> : <FolderIcon width={14} height={14} />}
                  </span>
                  <span>{loc.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Files Content Area */}
        <section className="retro-files__content">
          <div className="retro-files__grid">
            {items.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              return (
                <div
                  key={item.id}
                  className={`retro-files__card ${isSelected ? 'retro-files__card--selected' : ''}`}
                  onClick={() => handleItemClick(item)}
                  onDoubleClick={() => handleItemOpen(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleItemOpen(item)}
                >
                  <div className={`retro-files__icon retro-files__icon--${item.type}`}>
                    {renderIcon(item)}
                  </div>
                  <span className="retro-files__name">{item.name}</span>
                  <span className="retro-files__size">{item.size}</span>
                  <button
                    type="button"
                    className="retro-files__open-action"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleItemOpen(item);
                    }}
                  >
                    {item.type === 'folder' ? 'Open →' : 'Launch ↗'}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Selected Item Preview Bar */}
          {selectedItem && (
            <div className="retro-files__inspector">
              <div className="retro-files__inspector-header">
                <strong>{selectedItem.name}</strong>
                <span className="retro-files__inspector-type">[{selectedItem.type.toUpperCase()}]</span>
              </div>
              <p className="retro-files__inspector-desc">{selectedItem.desc}</p>
              <button
                type="button"
                className="retro-files__inspector-launch-btn"
                onClick={() => handleItemOpen(selectedItem)}
              >
                {selectedItem.type === 'folder' ? 'Browse Directory →' : 'Open in System App ↗'}
              </button>
            </div>
          )}
        </section>
      </div>

      {/* Status Bar */}
      <footer className="retro-files__statusbar">
        <span>{items.length} item{items.length !== 1 ? 's' : ''} in directory</span>
        <span>Ready · Double click or click button to open</span>
      </footer>
    </div>
  );
}
