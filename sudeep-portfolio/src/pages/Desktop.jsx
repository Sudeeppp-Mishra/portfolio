import { useState, useEffect, useCallback, useMemo } from 'react';
import RetroWallpaper from '../components/os/RetroWallpaper.jsx';
import RetroComputer from '../components/os/RetroComputer.jsx';
import RetroLockClock from '../components/os/RetroLockClock.jsx';
import SystemBar from '../components/os/SystemBar.jsx';
import Dock from '../components/os/Dock.jsx';
import Window from '../components/os/Window.jsx';
import { APP_ICONS, APP_TITLES } from '../components/os/AppIcons.jsx';

// Import apps
import FilesApp from '../components/os/apps/FilesApp.jsx';
import ProfileApp from '../components/os/apps/ProfileApp.jsx';
import WorkApp from '../components/os/apps/WorkApp.jsx';
import ToolkitApp from '../components/os/apps/ToolkitApp.jsx';
import JourneyApp from '../components/os/apps/JourneyApp.jsx';
import ContactApp from '../components/os/apps/ContactApp.jsx';
import ResumeApp from '../components/os/apps/ResumeApp.jsx';
import TerminalApp from '../components/os/apps/TerminalApp.jsx';
import AboutWorkstationModal from '../components/os/AboutWorkstationModal.jsx';
import BootSequence, { getHasBootedSession, clearBootSession } from '../components/os/BootSequence.jsx';

import '../styles/desktop.css';

let zIndexCounter = 100;

// Default window geometry based on app type
function getDefaultWindowGeometry(appId) {
  const w = window.innerWidth;
  const h = window.innerHeight;

  switch (appId) {
    case 'profile':
      return {
        x: Math.max(20, Math.min(100, w * 0.08)),
        y: Math.max(50, Math.min(80, h * 0.1)),
        w: Math.min(620, Math.max(340, w * 0.5)),
        h: Math.min(520, Math.max(380, h * 0.72)),
      };
    case 'files':
      return {
        x: Math.max(40, w * 0.12),
        y: Math.max(60, h * 0.12),
        w: Math.min(680, Math.max(360, w * 0.55)),
        h: Math.min(500, Math.max(360, h * 0.68)),
      };
    case 'work':
      return {
        x: Math.max(60, w * 0.15),
        y: Math.max(60, h * 0.1),
        w: Math.min(740, Math.max(360, w * 0.62)),
        h: Math.min(560, Math.max(400, h * 0.78)),
      };
    case 'toolkit':
      return {
        x: Math.max(50, w * 0.14),
        y: Math.max(70, h * 0.12),
        w: Math.min(680, Math.max(340, w * 0.56)),
        h: Math.min(520, Math.max(380, h * 0.72)),
      };
    case 'journey':
      return {
        x: Math.max(40, w * 0.1),
        y: Math.max(50, h * 0.08),
        w: Math.min(680, Math.max(350, w * 0.56)),
        h: Math.min(540, Math.max(400, h * 0.75)),
      };
    case 'contact':
      return {
        x: Math.max(80, w * 0.2),
        y: Math.max(70, h * 0.14),
        w: Math.min(580, Math.max(340, w * 0.48)),
        h: Math.min(520, Math.max(380, h * 0.72)),
      };
    case 'resume':
      return {
        x: Math.max(70, w * 0.18),
        y: Math.max(50, h * 0.08),
        w: Math.min(720, Math.max(360, w * 0.6)),
        h: Math.min(580, Math.max(420, h * 0.8)),
      };
    case 'terminal':
      return {
        x: Math.max(40, w * 0.12),
        y: Math.max(70, h * 0.12),
        w: Math.min(660, Math.max(350, w * 0.55)),
        h: Math.min(480, Math.max(340, h * 0.65)),
      };
    default:
      return {
        x: 100,
        y: 80,
        w: 520,
        h: 440,
      };
  }
}

// Start with a clean desktop (no windows auto-opened on refresh)
const INITIAL_WINDOWS = [];

const DESKTOP_SHORTCUTS = [
  { id: 'profile', label: 'About Me', tag: 'USER.TXT' },
  { id: 'work', label: 'Projects', tag: 'BIN/WORK' },
  { id: 'toolkit', label: 'Toolkit', tag: 'SKILLS.DAT' },
  { id: 'journey', label: 'Journey', tag: 'TIMELINE' },
  { id: 'files', label: 'File Manager', tag: 'STORAGE' },
  { id: 'terminal', label: 'Terminal', tag: 'TTY1' },
  { id: 'contact', label: 'Contact', tag: 'MAIL.BOX' },
  { id: 'resume', label: 'Resume', tag: 'CV.PDF' },
];

export default function Desktop() {
  const [windows, setWindows] = useState(INITIAL_WINDOWS);
  const [crtScanlines, setCrtScanlines] = useState(true);
  const [pcPower, setPcPower] = useState(false); // Starts on retro lock screen
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBooting, setIsBooting] = useState(false);
  const [bootKey, setBootKey] = useState(0);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);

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

  // Minimized windows
  const minimizedWins = useMemo(() => {
    return windows.filter((w) => w.minimized);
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
        const geom = getDefaultWindowGeometry(appId);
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
      case 'journey':
        return <JourneyApp />;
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
      <RetroWallpaper crtScanlines={crtScanlines} />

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
        />
      </div>

      {/* 3. Main Desktop Area: Always mounted for 60fps buttery smooth reveal */}
      <main className="retro-desktop-surface" role="main">
        {/* Retro Desktop Icons Grid */}
        <div className="retro-desktop-icons" role="region" aria-label="Desktop icons">
          {DESKTOP_SHORTCUTS.map((item, index) => {
            const IconComp = APP_ICONS[item.id];
            const isOpen = openAppIds.has(item.id);

            return (
              <button
                key={item.id}
                type="button"
                className={`retro-icon-btn ${isOpen ? 'retro-icon-btn--open' : ''} ${pcPower ? 'retro-icon-btn--revealed' : ''}`}
                style={{ animationDelay: `${index * 70}ms` }}
                onClick={() => handleOpenApp(item.id)}
                aria-label={`Open ${item.label}`}
              >
                <div className="retro-icon-frame">
                  {IconComp && <IconComp width={26} height={26} />}
                </div>
                <div className="retro-icon-text">
                  <span className="retro-icon-title">{item.label}</span>
                  <span className="retro-icon-tag">{item.tag}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Vintage Illustrated Personal Computer Station */}
        <RetroComputer
          onOpenTerminal={() => handleOpenApp('terminal')}
          onOpenFiles={() => handleOpenApp('files')}
          openWindowsCount={windows.length}
        />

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
    </div>
  );
}