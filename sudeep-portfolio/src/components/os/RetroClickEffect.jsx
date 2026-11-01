import { useEffect, useState } from 'react';

/**
 * RetroClickEffect — Vintage CRT Phosphor Click Feedback.
 * Spawns an authentic 8-bit retro crosshair / phosphor spark pulse
 * at the exact cursor position on every click.
 * Only active on desktop pointers (never interferes with mobile touch).
 */
export default function RetroClickEffect() {
  const [sparks, setSparks] = useState([]);

  useEffect(() => {
    // Only enable on devices that have a real mouse or trackpad pointer
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const handlePointerDown = (e) => {
      // Don't show if clicking with touch
      if (e.pointerType === 'touch') return;

      const id = Date.now() + Math.random();
      const spark = { id, x: e.clientX, y: e.clientY };

      setSparks((prev) => [...prev.slice(-6), spark]);

      setTimeout(() => {
        setSparks((prev) => prev.filter((s) => s.id !== id));
      }, 340);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  if (sparks.length === 0) return null;

  return (
    <div className="retro-click-layer" aria-hidden="true">
      {sparks.map((s) => (
        <span
          key={s.id}
          className="retro-click-sparkle"
          style={{ left: s.x, top: s.y }}
        >
          <span className="retro-click-sparkle__inner" />
        </span>
      ))}
    </div>
  );
}

