import { useRef, useCallback, useEffect, useState } from 'react';
import { APP_ICONS } from './AppIcons.jsx';

/**
 * Window — Retro OS window styled exactly like the window in the reference picture:
 * - Coral/orange-red header (#DE573F)
 * - Chunky dark espresso border (3.5px solid #281A14)
 * - Retro rounded corners (16px)
 * - Solid offset drop shadow (6px 6px 0px #281A14)
 * - Pixelated typography for window title
 * - Retro titlebar controls on the right (Close '✕', Min '−', Max '□')
 * - Draggable by the titlebar and properly z-indexed
 */
export default function Window({
  window: win,
  isActive,
  onClose,
  onMinimize,
  onToggleMaximize,
  onFocus,
  onMove,
  children,
}) {
  const windowRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handlePointerDown = useCallback(
    (e) => {
      if (e.target.closest('.retro-win-controls')) return;
      if (win.maximized || isMobile) return;
      onFocus(win.id);

      const startX = e.clientX;
      const startY = e.clientY;
      const origX = win.x;
      const origY = win.y;

      const handlePointerMove = (moveEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;
        const newX = Math.max(0, Math.min(origX + dx, window.innerWidth - 120));
        const newY = Math.max(34, Math.min(origY + dy, window.innerHeight - 80));
        onMove(win.id, newX, newY);
      };

      const handlePointerUp = () => {
        document.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerup', handlePointerUp);
      };

      document.addEventListener('pointermove', handlePointerMove);
      document.addEventListener('pointerup', handlePointerUp);
    },
    [win.id, win.x, win.y, win.maximized, isMobile, onFocus, onMove]
  );

  const handleWindowClick = useCallback(
    (e) => {
      e.stopPropagation();
      onFocus(win.id);
    },
    [win.id, onFocus]
  );

  if (win.minimized) return null;

  const AppIcon = APP_ICONS[win.appId];

  // Mobile or maximized styles
  const style = isMobile
    ? {
        position: 'absolute',
        left: 6,
        top: 38,
        right: 6,
        bottom: 56,
        zIndex: win.z,
      }
    : win.maximized
    ? {
        position: 'absolute',
        left: 12,
        top: 38,
        right: 12,
        bottom: 56,
        zIndex: win.z,
      }
    : {
        position: 'absolute',
        left: win.x,
        top: win.y,
        width: win.w,
        height: win.h,
        zIndex: win.z,
      };

  return (
    <div
      ref={windowRef}
      className={`retro-window ${isActive ? 'retro-window--active' : ''}`}
      style={style}
      onClick={handleWindowClick}
      role="dialog"
      aria-label={`${win.title} window`}
    >
      {/* Retro Title bar (Warm Coral #DE573F with dark border and pixel font) */}
      <div
        className="retro-window__titlebar"
        onPointerDown={handlePointerDown}
        style={{
          cursor: win.maximized || isMobile ? 'default' : 'grab',
        }}
      >
        {/* Left side: Icon + Title in Pixel Font */}
        <div className="retro-window__title-text">
          {AppIcon && (
            <span className="retro-window__title-icon" aria-hidden="true">
              <AppIcon width={16} height={16} />
            </span>
          )}
          <span className="retro-window__title-label">{win.title}</span>
        </div>

        {/* Right side: Retro Window Controls (matching the 'X' button in reference pic) */}
        <div className="retro-win-controls">
          <button
            type="button"
            className="retro-win-ctrl retro-win-ctrl--minimize"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(win.id);
            }}
            aria-label="Minimize window"
            title="Minimize"
          >
            <span aria-hidden="true">−</span>
          </button>

          <button
            type="button"
            className="retro-win-ctrl retro-win-ctrl--maximize"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMaximize(win.id);
            }}
            aria-label={win.maximized ? 'Restore window' : 'Maximize window'}
            title={win.maximized ? 'Restore' : 'Maximize'}
          >
            <span aria-hidden="true">{win.maximized ? '❐' : '□'}</span>
          </button>

          <button
            type="button"
            className="retro-win-ctrl retro-win-ctrl--close"
            onClick={(e) => {
              e.stopPropagation();
              onClose(win.id);
            }}
            aria-label="Close window"
            title="Close"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>
      </div>

      {/* Window Body (Warm Cream #FFFDF5 with dark ink text) */}
      <div className="retro-window__body">{children}</div>
    </div>
  );
}
