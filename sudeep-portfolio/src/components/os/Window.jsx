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
  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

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
      setIsDragging(true);
      if (typeof document !== 'undefined') {
        document.body.classList.add('retro-body--dragging');
      }

      const startX = e.clientX;
      const startY = e.clientY;
      const origX = win.x;
      const origY = win.y;

      const handlePointerMove = (moveEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;
        const topBarH = 38;
        const dockH = 68;
        const bottomSafetyMargin = 26;
        const surfaceW = typeof window !== 'undefined' ? window.innerWidth : 1200;
        const surfaceH = typeof window !== 'undefined' ? window.innerHeight - topBarH - dockH - bottomSafetyMargin : 650;
        const winW = win.w || 640;
        const winH = win.h || 480;

        const minX = 12;
        const maxX = Math.max(minX, surfaceW - winW - 16);
        const minY = 8;
        const maxY = Math.max(minY, surfaceH - Math.min(winH, surfaceH - minY));

        const newX = Math.max(minX, Math.min(origX + dx, maxX));
        const newY = Math.max(minY, Math.min(origY + dy, maxY));
        onMove(win.id, newX, newY);
      };

      const handlePointerUp = () => {
        setIsDragging(false);
        if (typeof document !== 'undefined') {
          document.body.classList.remove('retro-body--dragging');
        }
        document.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerup', handlePointerUp);
      };

      document.addEventListener('pointermove', handlePointerMove);
      document.addEventListener('pointerup', handlePointerUp);
    },
    [win.id, win.x, win.y, win.w, win.h, win.maximized, isMobile, onFocus, onMove]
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

  // Safe vertical bounds: window bottom never exceeds desktop surface or overlaps taskbar
  const topBarH = 38;
  const dockH = 68;
  const bottomSafetyMargin = 26;
  const viewportH = typeof window !== 'undefined' ? window.innerHeight : 800;
  const maxAvailableH = Math.max(260, viewportH - topBarH - dockH - bottomSafetyMargin - win.y);
  const safeH = Math.min(win.h, maxAvailableH);

  // Mobile or maximized styles: cleanly inset on desktop so borders, shadows, and margins are preserved
  const style = isMobile
    ? {
        position: 'absolute',
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
        zIndex: win.z,
      }
    : win.maximized
    ? {
        position: 'absolute',
        left: 16,
        top: 10,
        width: 'calc(100% - 32px)',
        height: 'calc(100% - 20px)',
        zIndex: win.z,
      }
    : {
        position: 'absolute',
        left: win.x,
        top: win.y,
        width: win.w,
        height: safeH,
        maxHeight: `${maxAvailableH}px`,
        zIndex: win.z,
      };

  return (
    <div
      ref={windowRef}
      className={`retro-window ${isActive ? 'retro-window--active' : ''} ${win.maximized ? 'retro-window--maximized' : ''} ${isMobile ? 'retro-window--mobile' : ''} ${isDragging ? 'retro-window--dragging' : ''}`}
      style={style}
      onClick={handleWindowClick}
      role="dialog"
      aria-label={`${win.title} window`}
    >
      {/* Retro Title bar (Warm Coral #DE573F with dark border and pixel font) */}
      <div
        className="retro-window__titlebar"
        onPointerDown={handlePointerDown}
        onDoubleClick={() => !isMobile && onToggleMaximize(win.id)}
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
            className="retro-win-ctrl retro-win-ctrl--maximize retro-win-ctrl--desktop-only"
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
