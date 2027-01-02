import { useState, useEffect, useCallback, useMemo } from 'react';
import RetroWallpaper from '../components/os/RetroWallpaper.jsx';
import RetroComputer from '../components/os/RetroComputer.jsx';
import RetroLockClock from '../components/os/RetroLockClock.jsx';
import SystemBar from '../components/os/SystemBar.jsx';
import Dock from '../components/os/Dock.jsx';
import Window from '../components/os/Window.jsx';
import PixelIcon from '../components/os/PixelIcon.jsx';
import { APP_TITLES } from '../components/os/AppIcons.jsx';

// Import apps
import FilesApp from '../components/os/apps/FilesApp.jsx';
import ProfileApp from '../components/os/apps/ProfileApp.jsx';
import WorkApp from '../components/os/apps/WorkApp.jsx';
import ToolkitApp from '../components/os/apps/ToolkitApp.jsx';
import EducationApp from '../components/os/apps/EducationApp.jsx';
import ExperienceApp from '../components/os/apps/ExperienceApp.jsx';
import ContactApp from '../components/os/apps/ContactApp.jsx';
import ResumeApp from '../components/os/apps/ResumeApp.jsx';
import TerminalApp from '../components/os/apps/TerminalApp.jsx';
import AboutWorkstationModal from '../components/os/AboutWorkstationModal.jsx';
import BootSequence, { clearBootSession } from '../components/os/BootSequence.jsx';
import RetroClickEffect from '../components/os/RetroClickEffect.jsx';
import RetroStickyNote from '../components/os/RetroStickyNote.jsx';

import '../styles/desktop.css';

let zIndexCounter = 1100;

// Default window geometry based on app type — Centered safely with generous margins from taskbar & menu bar
function getDefaultWindowGeometry(appId, existingCount = 0) {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
  const h = typeof window !== 'undefined' ? window.innerHeight : 800;

  // Available surface height inside retro-desktop-surface (between 38px system bar, ~58px dock, and safety margin)
  const topBarH = 38;
  const dockH = 60;
  const bottomMargin = 22; // strict safety breathing room above the running taskbar
  const surfaceH = Math.max(260, h - topBarH - dockH - bottomMargin);

  let width = 660;
  let height = 480;

  switch (appId) {
    case 'profile':
      width = Math.min(640, Math.max(340, Math.round(w * 0.50)));
      height = Math.min(500, Math.max(340, Math.round(surfaceH * 0.88)));
      break;
    case 'files':
      width = Math.min(700, Math.max(360, Math.round(w * 0.58)));
      height = Math.min(490, Math.max(340, Math.round(surfaceH * 0.85)));
      break;
    case 'work':
      width = Math.min(760, Math.max(360, Math.round(w * 0.62)));
      height = Math.min(520, Math.max(360, Math.round(surfaceH * 0.90)));
      break;
    case 'toolkit':
      width = Math.min(700, Math.max(340, Math.round(w * 0.58)));
      height = Math.min(490, Math.max(340, Math.round(surfaceH * 0.86)));
      break;
    case 'education':
      width = Math.min(700, Math.max(350, Math.round(w * 0.58)));
      height = Math.min(490, Math.max(340, Math.round(surfaceH * 0.86)));
      break;
    case 'experience':
      width = Math.min(720, Math.max(350, Math.round(w * 0.60)));
      height = Math.min(510, Math.max(360, Math.round(surfaceH * 0.88)));
      break;
    case 'journey':
      width = Math.min(700, Math.max(350, Math.round(w * 0.58)));
      height = Math.min(490, Math.max(340, Math.round(surfaceH * 0.86)));
      break;
    case 'contact':
      width = Math.min(640, Math.max(340, Math.round(w * 0.52)));
      height = Math.min(540, Math.max(380, Math.round(surfaceH * 0.90)));
      break;
    case 'resume':
      width = Math.min(720, Math.max(360, Math.round(w * 0.60)));
      height = Math.min(520, Math.max(360, Math.round(surfaceH * 0.90)));
      break;
    case 'terminal':
      width = Math.min(680, Math.max(350, Math.round(w * 0.56)));
      height = Math.min(460, Math.max(320, Math.round(surfaceH * 0.82)));
      break;
    default:
      width = Math.min(620, Math.max(340, Math.round(w * 0.50)));
      height = Math.min(460, Math.max(300, Math.round(surfaceH * 0.82)));
      break;
  }

  // Ensure window fits strictly within the available desktop surface
  const finalW = Math.min(width, Math.max(280, w - 32));
  const finalH = Math.min(height, surfaceH);

  // Center horizontally & vertically inside the desktop area
  const centerX = Math.max(16, Math.round((w - finalW) / 2));
  const centerY = Math.max(10, Math.round((surfaceH - finalH) / 2));

  // Subtle stagger if multiple windows are open so title bars are visible
  const stagger = (existingCount % 4) * 16;
  const x = Math.max(12, Math.min(w - finalW - 16, centerX + stagger));
  const y = Math.max(8, Math.min(surfaceH - finalH, centerY + stagger));

  return { x, y, w: finalW, h: finalH };
}

// Start with a clean desktop (no windows auto-opened on refresh)
const INITIAL_WINDOWS = [];

// 10 Balanced Desktop Icons in 2 Distinct Logical Groups
const PORTFOLIO_SHORTCUTS = [
  { id: 'profile', label: 'About Me', tag: 'about.txt' },
  { id: 'work', label: 'Projects', tag: 'projects/' },
  { id: 'toolkit', label: 'Skills', tag: 'skills.conf' },
  { id: 'experience', label: 'Experience', tag: 'exp.log' },
  { id: 'education', label: 'Education', tag: 'edu.log' },
  { id: 'resume', label: 'Resume', tag: 'resume.pdf' },
];

const UTILITY_SHORTCUTS = [
  { id: 'terminal', label: 'Terminal', tag: 'bash' },
  { id: 'files', label: 'Files', tag: '~/files' },
  { id: 'contact', label: 'Contact', tag: 'mail.box' },
];

export default function Desktop() {
  const [windows, setWindows] = useState(INITIAL_WINDOWS);
  const [crtScanlines, setCrtScanlines] = useState(true);
  const [pcPower, setPcPower] = useState(false); // Starts on retro lock screen
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBooting, setIsBooting] = useState(false);
  const [bootKey, setBootKey] = useState(0);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [selectedIconId, setSelectedIconId] = useState(null);
  const [lastAppAction, setLastAppAction] = useState(null);

  // Sync fullscreen state if user exits via Esc key
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Smooth authentic retro hardware wake & boot sequence
  const handleUnlock = useCallback(() => {
    if (pcPower || isBooting) return;
    setBootKey((k) => k + 1);
    setIsBooting(true);
  }, [pcPower, isBooting]);

  const handleBootComplete = useCallback(() => {
    setIsBooting(false);
    setPcPower(true);
  }, []);

  // Lock Screen: press ANY key to unlock immediately (disabled while booting or awake)
  useEffect(() => {
    if (pcPower || isBooting) return;
    const handleKeyDown = (e) => {
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
      handleUnlock();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pcPower, isBooting, handleUnlock]);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const handleCloseAllWindows = useCallback(() => {
    setWindows([]);
  }, []);

  const handleRestart = useCallback(() => {
    setWindows([]);
    clearBootSession();
    setPcPower(false);
    setBootKey((k) => k + 1);
    setIsBooting(true);
  }, []);

  // Global desktop keyboard shortcuts matching the menu hints (⌥I, ⌥C, ⌥W, ⌥P, ⌥R, ⌥L)
  useEffect(() => {
    if (!pcPower) return;
    const handleShortcuts = (e) => {
      if (e.altKey) {
        if (e.code === 'KeyI') {
          e.preventDefault();
          setIsAboutModalOpen((v) => !v);
        } else if (e.code === 'KeyC') {
          e.preventDefault();
          setCrtScanlines((v) => !v);
        } else if (e.code === 'KeyW') {
          e.preventDefault();
          handleCloseAllWindows();
        } else if (e.code === 'KeyL' || e.code === 'KeyP') {
          e.preventDefault();
          setPcPower(false);
        } else if (e.code === 'KeyR') {
          e.preventDefault();
          handleRestart();
        }
      }
    };
    window.addEventListener('keydown', handleShortcuts);
    return () => window.removeEventListener('keydown', handleShortcuts);
  }, [pcPower, handleCloseAllWindows, handleRestart]);

  // The active window is ALWAYS the visible window with the highest z-index
  const activeWin = useMemo(() => {
    const visible = windows.filter((w) => !w.minimized);
    if (visible.length === 0) return null;
    return visible.reduce((top, w) => (w.z > top.z ? w : top), visible[0]);
  }, [windows]);

  const activeAppTitle = activeWin ? activeWin.title : '';
  const activeWindowId = activeWin ? activeWin.id : null;

  // Set of open app IDs
  const openAppIds = useMemo(() => {
    return new Set(windows.filter((w) => !w.minimized).map((w) => w.appId));
  }, [windows]);

  // Focus a window (brings to top z-index, instantly making it active)
  const handleFocusWindow = useCallback((id) => {
    const nextZ = ++zIndexCounter;
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, z: nextZ } : w))
    );
  }, []);

  // Open an app (or restore/focus it instantly if already open)
  const handleOpenApp = useCallback(
    (appId) => {
      // If PC is off, turn it on first
      if (!pcPower) setPcPower(true);

      const allShortcuts = [...PORTFOLIO_SHORTCUTS, ...UTILITY_SHORTCUTS];
      const match = allShortcuts.find((s) => s.id === appId);
      setLastAppAction({
        id: appId,
        label: match ? match.label : appId,
        tag: match ? match.tag : `${appId}.sys`,
        timestamp: Date.now(),
      });

      setWindows((prev) => {
        const nextZ = ++zIndexCounter;
        const existing = prev.find((w) => w.appId === appId);
        if (existing) {
          return prev.map((w) =>
            w.id === existing.id
              ? { ...w, minimized: false, z: nextZ }
              : w
          );
        }
        const geom = getDefaultWindowGeometry(appId, prev.length);
        const newWin = {
          id: `${appId}-${Date.now()}`,
          appId,
          title: APP_TITLES[appId] || 'Application',
          x: geom.x,
          y: geom.y,
          w: geom.w,
          h: geom.h,
          z: nextZ,
          minimized: false,
          maximized: false,
        };
        return [...prev, newWin];
      });
    },
    [pcPower]
  );

  // Reset desktop icons selection
  const handleResetIconPositions = useCallback(() => {
    setSelectedIconId(null);
  }, []);

  // Close window
  const handleCloseWindow = useCallback((id) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }, []);

  // Minimize window
  const handleMinimizeWindow = useCallback((id) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
  }, []);

  // Restore minimized window (brings to top z-index, instantly making it active)
  const handleRestoreWindow = useCallback((id) => {
    const nextZ = ++zIndexCounter;
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, minimized: false, z: nextZ } : w
      )
    );
  }, []);

  // Toggle maximize
  const handleToggleMaximize = useCallback((id) => {
    const nextZ = ++zIndexCounter;
    setWindows((prev) =>
      prev.map((w) => {
        if (w.id !== id) return w;
        return { ...w, maximized: !w.maximized, z: nextZ };
      })
    );
  }, []);

  // Move window
  const handleMoveWindow = useCallback((id, x, y) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, x, y } : w))
    );
  }, []);

  // Render content of a given window
  const renderWindowContent = (win) => {
    switch (win.appId) {
      case 'profile':
        return <ProfileApp />;
      case 'work':
        return <WorkApp onOpenApp={handleOpenApp} />;
      case 'toolkit':
        return <ToolkitApp />;
      case 'education':
        return <EducationApp />;
      case 'experience':
        return <ExperienceApp />;
      case 'journey':
        return <EducationApp />;
      case 'files':
        return <FilesApp onOpenApp={handleOpenApp} />;
      case 'contact':
        return <ContactApp />;
      case 'resume':
        return <ResumeApp />;
      case 'terminal':
        return <TerminalApp onOpenApp={handleOpenApp} />;
      default:
        return (
          <div className="retro-empty-state">
            <p>Ready for input.</p>
          </div>
        );
    }
  };

  return (
    <div className="retro-os-root">
      {/* 1. Retro Striped Wallpaper matching user reference picture */}
      <RetroWallpaper />

      {/* 2. Retro System Bar at top (hidden on lockscreen / boot) */}
      <div className={`retro-topbar-wrapper ${!pcPower ? 'retro-topbar--hidden' : ''}`}>
        <SystemBar
          activeAppTitle={activeAppTitle}
          crtScanlines={crtScanlines}
          onToggleCrt={() => setCrtScanlines((v) => !v)}
          pcPower={pcPower}
          onTogglePower={() => {
            if (pcPower) {
              setPcPower(false);
            } else {
              handleUnlock();
            }
          }}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          onOpenApp={handleOpenApp}
          onCloseAllWindows={handleCloseAllWindows}
          onOpenAboutWorkstation={() => setIsAboutModalOpen(true)}
          openWindowsCount={windows.length}
          onRestart={handleRestart}
          onResetIcons={handleResetIconPositions}
        />
      </div>

      {/* 3. Main Desktop Area: Always mounted for 60fps buttery smooth reveal */}
      <main
        className="retro-desktop-surface"
        role="main"
        onClick={() => setSelectedIconId(null)}
      >
        {/* Retro Desktop Icons: 3-column layout inside the widened Coral mural */}
        <div className="retro-desktop-icons" role="region" aria-label="Desktop icons">
          {/* Section 1: Portfolio Apps (6 items: 2 rows of 3) */}
          <div className="retro-icons-group retro-icons-group--portfolio" aria-label="Portfolio applications">
            <div className="retro-icons-header" aria-hidden="true">
              <span className="retro-icons-header-line" />
              <span className="retro-icons-header-badge">PORTFOLIO</span>
              <span className="retro-icons-header-line" />
            </div>
            <div className="retro-icons-grid">
              {PORTFOLIO_SHORTCUTS.map((item, index) => {
                const isOpen = openAppIds.has(item.id);
                const isSelected = selectedIconId === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`retro-desktop-icon ${isOpen ? 'retro-desktop-icon--open' : ''} ${isSelected ? 'retro-desktop-icon--selected' : ''} ${pcPower ? 'retro-desktop-icon--revealed' : ''}`}
                    style={{ '--icon-idx': index }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedIconId(item.id);
                      handleOpenApp(item.id);
                    }}
                    onFocus={() => setSelectedIconId(item.id)}
                    aria-label={`Open ${item.label} (${item.tag})`}
                    title={`${item.label} (${item.tag}) — Click to open`}
                  >
                    <div className={`retro-pixel-icon-wrap ${isOpen ? 'retro-pixel-icon-wrap--open' : ''} ${isSelected ? 'retro-pixel-icon-wrap--selected' : ''}`}>
                      <PixelIcon name={item.id} size={52} />
                    </div>
                    <div className={`retro-icon-label-pill ${isSelected ? 'retro-icon-label-pill--selected' : ''}`}>
                      <span className="retro-icon-label-name">{item.label}</span>
                      <span className="retro-icon-label-tag">{item.tag}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: System Utilities (3 items: 1 row of 3) */}
          <div className="retro-icons-group retro-icons-group--tools" aria-label="System utilities">
            <div className="retro-icons-header" aria-hidden="true">
              <span className="retro-icons-header-line" />
              <span className="retro-icons-header-badge">SYSTEM TOOLS</span>
              <span className="retro-icons-header-line" />
            </div>
            <div className="retro-icons-grid">
              {UTILITY_SHORTCUTS.map((item, index) => {
                const isOpen = openAppIds.has(item.id);
                const isSelected = selectedIconId === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`retro-desktop-icon ${isOpen ? 'retro-desktop-icon--open' : ''} ${isSelected ? 'retro-desktop-icon--selected' : ''} ${pcPower ? 'retro-desktop-icon--revealed' : ''}`}
                    style={{ '--icon-idx': index + 6 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedIconId(item.id);
                      handleOpenApp(item.id);
                    }}
                    onFocus={() => setSelectedIconId(item.id)}
                    aria-label={`Open ${item.label} (${item.tag})`}
                    title={`${item.label} (${item.tag}) — Click to open`}
                  >
                    <div className={`retro-pixel-icon-wrap ${isOpen ? 'retro-pixel-icon-wrap--open' : ''} ${isSelected ? 'retro-pixel-icon-wrap--selected' : ''}`}>
                      <PixelIcon name={item.id} size={52} />
                    </div>
                    <div className={`retro-icon-label-pill ${isSelected ? 'retro-icon-label-pill--selected' : ''}`}>
                      <span className="retro-icon-label-name">{item.label}</span>
                      <span className="retro-icon-label-tag">{item.tag}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Vintage Illustrated Personal Computer Station */}
        <RetroComputer
          onOpenTerminal={() => handleOpenApp('terminal')}
          onOpenFiles={() => handleOpenApp('files')}
          openWindowsCount={windows.length}
          lastAppAction={lastAppAction}
        />

        {/* Tactile Vintage Sticky Memo Note */}
        <RetroStickyNote />

        {/* Windows Rendering Layer */}
        {windows.map((win) => (
          <Window
            key={win.id}
            window={win}
            isActive={win.id === activeWindowId}
            onClose={handleCloseWindow}
            onMinimize={handleMinimizeWindow}
            onToggleMaximize={handleToggleMaximize}
            onFocus={handleFocusWindow}
            onMove={handleMoveWindow}
          >
            {renderWindowContent(win)}
          </Window>
        ))}
      </main>

      {/* 4. Retro Tactile Taskbar at bottom (shows ONLY when windows are open) */}
      <div className={`retro-dock-wrapper ${!pcPower || windows.length === 0 ? 'retro-dock--hidden' : ''}`}>
        <Dock
          windows={windows}
          activeWindowId={activeWindowId}
          onFocusWin={handleFocusWindow}
          onMinimizeWin={handleMinimizeWindow}
          onRestoreWin={handleRestoreWindow}
          onCloseWin={handleCloseWindow}
        />
      </div>

      {/* 5. Authentic Vintage Hardware Boot Sequence (0 to 3.5s) */}
      {isBooting && (
        <BootSequence key={bootKey} force={true} onComplete={handleBootComplete} />
      )}

      {/* 6. Lock Screen Overlay (shown when powered off and not booting) */}
      {!pcPower && !isBooting && (
        <div
          className="retro-pc-poweroff-overlay"
          role="button"
          tabIndex={0}
          aria-label="System Standby Lock Screen - Click anywhere or press any key to enter"
          onClick={handleUnlock}
          onTouchEnd={handleUnlock}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleUnlock()}
        >
          <div className="retro-lockscreen-pc-center">
            {/* Vintage CRT Digital Clock */}
            <RetroLockClock />

            {/* Vintage Personal Computer Station */}
            <RetroComputer
              isStandby={true}
              onPowerOn={handleUnlock}
            />
          </div>

          {/* Sleek bottom hint matching Boot Sequence design */}
          <div className="retro-lockscreen-hint">
            <span className="retro-lock-text-desktop">PRESS ANY KEY OR CLICK TO ENTER</span>
            <span className="retro-lock-text-mobile">TAP ANYWHERE TO ENTER</span>
            <span className="retro-boot-skip-key">↵</span>
          </div>
        </div>
      )}
      {/* 6. Retro System "About This Workstation" Modal Dialog */}
      <AboutWorkstationModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
      />

      {/* 7. Retro Phosphor Click Feedback Sparkle */}
      <RetroClickEffect />

      {/* 8. Global CRT Phosphor Scanline & Ambient Curvature Overlay (paused on Resume for readability) */}
      {crtScanlines && activeWin?.appId !== 'resume' && (
        <div className="crt-global-screen-overlay" aria-hidden="true" />
      )}
    </div>
  );
}