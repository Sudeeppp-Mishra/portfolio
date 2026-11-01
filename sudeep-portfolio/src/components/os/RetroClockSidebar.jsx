import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

/**
 * RetroClockSidebar — Retro-styled slide-in panel with:
 * - Analog clock (SVG, live second hand)
 * - Digital time readout (amber on dark)
 * - Monthly calendar grid with today highlighted
 * Triggered by clicking the clock/date in the system bar.
 */
export default function RetroClockSidebar({ isOpen, onClose }) {
  const [time, setTime] = useState(new Date());
  const [calMonth, setCalMonth] = useState(() => new Date().getMonth());
  const [calYear, setCalYear] = useState(() => new Date().getFullYear());

  // Live clock — only ticks while sidebar is open
  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  // ── Clock hand angles ──
  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  const hourDeg = (hours % 12) * 30 + minutes * 0.5;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const secondDeg = seconds * 6;

  // ── Calendar logic ──
  const today = new Date();
  const firstDayOfWeek = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const monthName = new Date(calYear, calMonth).toLocaleString('en-US', { month: 'long' });

  const prevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const resetToToday = () => {
    setCalMonth(today.getMonth());
    setCalYear(today.getFullYear());
  };

  const isToday = (day) =>
    day === today.getDate() &&
    calMonth === today.getMonth() &&
    calYear === today.getFullYear();

  // Build grid cells (empty slots + day numbers)
  const calCells = [];
  for (let i = 0; i < firstDayOfWeek; i++) calCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) calCells.push(d);

  if (!isOpen) return null;

  // Hour markers (12 ticks)
  const hourMarkers = [...Array(12)].map((_, i) => {
    const angle = ((i * 30 - 90) * Math.PI) / 180;
    const isMajor = i % 3 === 0;
    const r1 = isMajor ? 73 : 78;
    const r2 = 85;
    return (
      <line
        key={`tick-${i}`}
        x1={100 + r1 * Math.cos(angle)}
        y1={100 + r1 * Math.sin(angle)}
        x2={100 + r2 * Math.cos(angle)}
        y2={100 + r2 * Math.sin(angle)}
        stroke={isMajor ? '#E9A737' : '#5C4A42'}
        strokeWidth={isMajor ? 3 : 1.5}
        strokeLinecap="round"
      />
    );
  });

  // Hour numbers
  const hourNumbers = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, i) => {
    const angle = ((i * 30 - 90) * Math.PI) / 180;
    const r = 63;
    return (
      <text
        key={`num-${num}`}
        x={100 + r * Math.cos(angle)}
        y={100 + r * Math.sin(angle) + 1}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#281A14"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="'Pixelify Sans', monospace"
      >
        {num}
      </text>
    );
  });

  // Render via portal so it escapes the topbar-wrapper's will-change stacking context
  return createPortal(
    <>
      {/* Translucent backdrop */}
      <div
        className="retro-clock-sidebar-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sidebar panel */}
      <aside className="retro-clock-sidebar" role="complementary" aria-label="Clock & Calendar">
        {/* Close button */}
        <button
          type="button"
          className="retro-clock-sidebar__close"
          onClick={onClose}
          title="Close"
          aria-label="Close clock panel"
        >
          ×
        </button>

        {/* ═══ Analog Clock ═══ */}
        <div className="retro-clock-face-wrap">
          <svg viewBox="0 0 200 200" className="retro-clock-svg" aria-hidden="true">
            {/* Outer face — warm cream dial */}
            <circle cx="100" cy="100" r="94" fill="#FAF1DC" stroke="#281A14" strokeWidth="2.5" />
            {/* Inner ring — warm accent */}
            <circle cx="100" cy="100" r="89" fill="none" stroke="#D6CEBE" strokeWidth="1" />
            {/* Aged dial texture — concentric rings */}
            <circle cx="100" cy="100" r="70" fill="none" stroke="#E8DCC8" strokeWidth="0.5" opacity="0.6" />
            <circle cx="100" cy="100" r="50" fill="none" stroke="#E8DCC8" strokeWidth="0.3" opacity="0.4" />

            {/* Minute dots (60 small dots) */}
            {[...Array(60)].map((_, i) => {
              if (i % 5 === 0) return null;
              const angle = ((i * 6 - 90) * Math.PI) / 180;
              return (
                <circle
                  key={`dot-${i}`}
                  cx={100 + 83 * Math.cos(angle)}
                  cy={100 + 83 * Math.sin(angle)}
                  r="0.8"
                  fill="#5C4A42"
                  opacity="0.4"
                />
              );
            })}

            {/* Hour markers */}
            {hourMarkers}

            {/* Hour numbers */}
            {hourNumbers}

            {/* Hour hand — chunky retro */}
            <g transform={`rotate(${hourDeg}, 100, 100)`}>
              <rect x="97" y="48" width="6" height="56" rx="2" fill="#281A14" />
              <rect x="98" y="50" width="4" height="52" rx="1.5" fill="#3A2A22" />
            </g>

            {/* Minute hand — thinner retro */}
            <g transform={`rotate(${minuteDeg}, 100, 100)`}>
              <rect x="98" y="26" width="4" height="78" rx="1.5" fill="#281A14" />
              <rect x="99" y="28" width="2" height="74" rx="1" fill="#3A2A22" />
            </g>

            {/* Second hand — coral with counterweight */}
            <g transform={`rotate(${secondDeg}, 100, 100)`}>
              <line
                x1="100" y1="120"
                x2="100" y2="20"
                stroke="#DE573F"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="100" cy="116" r="3.5" fill="#DE573F" />
            </g>

            {/* Center pin — golden amber */}
            <circle cx="100" cy="100" r="6" fill="#E9A737" />
            <circle cx="100" cy="100" r="3.5" fill="#DE573F" />
            <circle cx="100" cy="100" r="1.5" fill="#FAF1DC" />
          </svg>

          {/* Small digital time under the clock face */}
          <div className="retro-clock-face-time" aria-live="polite">
            {time.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: false,
            })}
          </div>
        </div>

        {/* ═══ Calendar ═══ */}
        <div className="retro-calendar">
          {/* Month nav header */}
          <div className="retro-calendar__header">
            <button type="button" onClick={prevMonth} className="retro-calendar__nav" title="Previous month">
              ◀
            </button>
            <button type="button" onClick={resetToToday} className="retro-calendar__title" title="Jump to today">
              {monthName} {calYear}
            </button>
            <button type="button" onClick={nextMonth} className="retro-calendar__nav" title="Next month">
              ▶
            </button>
          </div>

          {/* Day-of-week header */}
          <div className="retro-calendar__grid">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <span key={`dow-${i}`} className="retro-calendar__dow">
                {d}
              </span>
            ))}

            {/* Day cells */}
            {calCells.map((day, i) => (
              <span
                key={`cell-${i}`}
                className={`retro-calendar__day${!day ? ' retro-calendar__day--empty' : ''}${day && isToday(day) ? ' retro-calendar__day--today' : ''}`}
              >
                {day || ''}
              </span>
            ))}
          </div>
        </div>

        {/* ═══ Footer ═══ */}
        <div className="retro-clock-sidebar__footer">
          {time.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </div>
      </aside>
    </>,
    document.body
  );
}

