import { APP_ICONS, APP_TITLES } from './AppIcons.jsx';

/**
 * Taskbar (Dock) — Retro tactile taskbar for actively open windows.
 * Displays ONLY windows that are currently open in the session.
 * Features:
 * - Switching between open windows
 * - Minimize / restore toggle when clicking window tab
 * - Distinct styling for active vs background vs minimized windows
 * - Quick close button (×) on each tab
 */
export default function Dock({
  windows = [],
  activeWindowId,
  onFocusWin,
  onMinimizeWin,
  onRestoreWin,
  onCloseWin,
}) {
  if (!windows || windows.length === 0) {
    return null;
  }

  return (
    <nav className="retro-dock" role="navigation" aria-label="Active windows taskbar">
      <div className="retro-dock__inner">
        <div className="retro-dock__task-badge">
          <span className="retro-dock__task-label">RUNNING:</span>
        </div>

        <div className="retro-dock__apps">
          {windows.map((win) => {
            const IconComp = APP_ICONS[win.appId];
            const title = win.title || APP_TITLES[win.appId] || 'Window';
            const isFocused = !win.minimized && win.id === activeWindowId;
            const isMinimized = Boolean(win.minimized);

            const handleTabClick = () => {
              if (isMinimized) {
                onRestoreWin?.(win.id);
              } else if (isFocused) {
                onMinimizeWin?.(win.id);
              } else {
                onFocusWin?.(win.id);
              }
            };

            return (
              <div
                key={win.id}
                className={`retro-dock__item retro-dock__tab ${
                  isFocused ? 'retro-dock__item--active' : ''
                } ${isMinimized ? 'retro-dock__item--minimized' : ''}`}
                onClick={handleTabClick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleTabClick()}
                title={`${title} ${isMinimized ? '(Minimized - Click to restore)' : isFocused ? '(Active - Click to minimize)' : '(Click to bring to front)'}`}
                aria-label={`${title} window`}
              >
                <span className="retro-dock__icon-wrap">
                  {IconComp && <IconComp width={18} height={18} />}
                </span>

                <span className="retro-dock__label">{title}</span>

                {/* Status indicator LED */}
                {isFocused && (
                  <span className="retro-dock__led" title="Active Window" aria-hidden="true" />
                )}

                {/* Minimized status tag */}
                {isMinimized && (
                  <span className="retro-dock__min-tag">MIN</span>
                )}

                {/* Direct Close Button */}
                <button
                  type="button"
                  className="retro-dock__tab-close"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCloseWin?.(win.id);
                  }}
                  title="Close Window"
                  aria-label={`Close ${title}`}
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
