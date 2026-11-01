import { useState, useEffect } from 'react';

/**
 * RetroLockClock — Welcome lock-screen widget with:
 * - Personal greeting & name badge
 * - Live digital clock (warm retro style)
 * - Formatted date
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

  // Greeting based on time of day
  const hour = now.getHours();
  let greeting = 'Good Evening';
  if (hour < 12) greeting = 'Good Morning';
  else if (hour < 17) greeting = 'Good Afternoon';

  return (
    <div className="retro-lockscreen-clock" role="timer" aria-live="off">
      {/* Personal branding */}
      <div className="retro-lock-branding">
        <img
          src="/favicon.svg"
          alt="SM"
          width="48"
          height="48"
          className="retro-lock-monogram"
        />
        <div className="retro-lock-greeting">{greeting}</div>
        <h1 className="retro-lock-name">Sudeep Mishra</h1>
        <div className="retro-lock-role">
          <span className="retro-lock-role-dot" aria-hidden="true" />
          Computer Engineering • Kathmandu, Nepal
        </div>
      </div>

      {/* Time */}
      <div className="retro-lockscreen-time">
        <span className="retro-lock-digits">{hours}</span>
        <span className="retro-lock-colon">:</span>
        <span className="retro-lock-digits">{minutes}</span>
        <span className="retro-lock-seconds">:{seconds}</span>
      </div>

      {/* Date */}
      <div className="retro-lockscreen-date">
        <span className="retro-lock-calendar-icon">▦</span>
        <span>{dateStr}</span>
      </div>
    </div>
  );
}
