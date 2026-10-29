import { useState, useEffect } from 'react';

/**
 * RetroLockClock — Vintage digital LED / CRT phosphor clock
 * for the system lock screen.
 * Features:
 * - Razor-sharp retro typography using 'VT323' & 'Pixelify Sans'
 * - Real-time hours, minutes, seconds display with pulsing colon
 * - Full capitalized retro date format (e.g. MONDAY, OCT 26, 2026)
 * - Warm ambient amber glow matching the CRT workstation theme
 */
export default function RetroLockClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  const dateStr = now
    .toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
    .toUpperCase();

  return (
    <div className="retro-lockscreen-clock" role="timer" aria-live="off">
      <div className="retro-lockscreen-time">
        <span className="retro-lock-digits">{hours}</span>
        <span className="retro-lock-colon">:</span>
        <span className="retro-lock-digits">{minutes}</span>
        <span className="retro-lock-seconds">:{seconds}</span>
      </div>
      <div className="retro-lockscreen-date">
        <span className="retro-lock-calendar-icon">▦</span>
        <span>{dateStr}</span>
      </div>
    </div>
  );
}
