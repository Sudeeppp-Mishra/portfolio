import { useState, useRef, useCallback } from 'react';

/**
 * RetroStickyNote — Tangible physical desk memo / sticky note.
 * Overlaps the desktop surface with warm post-it paper texture,
 * realistic translucent tape, angled pin tilt, and draggable physics.
 */
export default function RetroStickyNote() {
  const [isOpen, setIsOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [position, setPosition] = useState(() => {
    // Initial desktop placement: right side, above the PC widget
    if (typeof window !== 'undefined') {
      const isNarrow = window.innerWidth < 1024;
      if (isNarrow) {
        return { x: Math.max(16, Math.round(window.innerWidth * 0.55)), y: 65 };
      }
      // Right side — centered above the retro PC widget (right:2.5rem, width:320px)
      const pcCenterX = window.innerWidth - 40 - 160; // right:2.5rem + half PC width
      return { x: Math.max(400, pcCenterX - 128), y: 46 }; // 128 = half sticky note width
    }
    return { x: 900, y: 46 };
  });

  const [isDragging, setIsDragging] = useState(false);
  const noteRef = useRef(null);

  // Dragging logic
  const handlePointerDown = useCallback(
    (e) => {
      if (e.target.closest('button') || e.target.closest('a')) return;
      setIsDragging(true);

      const startX = e.clientX;
      const startY = e.clientY;
      const initialPos = { ...position };

      const handlePointerMove = (moveEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;
        const newX = Math.max(10, Math.min(initialPos.x + dx, window.innerWidth - 180));
        const newY = Math.max(40, Math.min(initialPos.y + dy, window.innerHeight - 80));
        setPosition({ x: newX, y: newY });
      };

      const handlePointerUp = () => {
        setIsDragging(false);
        document.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerup', handlePointerUp);
      };

      document.addEventListener('pointermove', handlePointerMove);
      document.addEventListener('pointerup', handlePointerUp);
    },
    [position]
  );

  if (!isOpen) {
    return (
      <button
        type="button"
        className="retro-sticky-reopen-btn"
        onClick={() => setIsOpen(true)}
        title="Open Desk Sticky Note"
        aria-label="Open Desk Sticky Note"
      >
        <span>📌 MEMO</span>
      </button>
    );
  }

  return (
    <aside
      ref={noteRef}
      className={`retro-sticky-note ${isDragging ? 'retro-sticky-note--dragging' : ''} ${isMinimized ? 'retro-sticky-note--minimized' : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      role="complementary"
      aria-label="Desktop Memo Note"
    >
      {/* Translucent Frosted Scotch Tape */}
      <div
        className="retro-sticky-tape"
        onPointerDown={handlePointerDown}
        title="Drag note"
      />

      {/* Note Header / Controls */}
      <div className="retro-sticky-header" onPointerDown={handlePointerDown}>
        <div className="retro-sticky-title">
          <span className="retro-sticky-pin">📌</span>
          <span className="retro-sticky-tag">MEMO</span>
        </div>
        <div className="retro-sticky-actions">
          <button
            type="button"
            className="retro-sticky-btn"
            onClick={() => setIsMinimized((v) => !v)}
            title={isMinimized ? 'Expand note' : 'Fold note'}
            aria-label={isMinimized ? 'Expand note' : 'Fold note'}
          >
            {isMinimized ? '▼' : '▲'}
          </button>
          <button
            type="button"
            className="retro-sticky-btn retro-sticky-btn--close"
            onClick={() => setIsOpen(false)}
            title="Dismiss note"
            aria-label="Dismiss note"
          >
            ×
          </button>
        </div>
      </div>

      {/* Note Body: Sudeep's signature personal quote */}
      {!isMinimized && (
        <div className="retro-sticky-body retro-sticky-body--quote">
          <blockquote className="retro-sticky-quote">
            “Just passing through, hoping to leave a gentle trace.”
          </blockquote>
          <div className="retro-sticky-footer">
            <span className="retro-sticky-sig">— Sudeep</span>
          </div>

          {/* Visitor desk interaction hint */}
          <div className="retro-sticky-tip-strip">
            <span className="retro-sticky-tip-icon">💡</span>
            <span className="retro-sticky-tip-text">
              Tip: Click any icon to open. Double-click titlebars to maximize. Drag windows &amp; desk items freely.
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}
