import { useState, useEffect } from 'react';
import { OS_VERSION } from '../../data/portfolioData.js';

/**
 * RetroComputer — Illustrated vintage personal computer workstation
 * exactly matching the CRT monitor, dual floppy chassis, and keyboard
 * in the user's reference picture.
 *
 * Features:
 * - High-contrast Sudeep monogram medallion inside the CRT display
 * - 2 Meaningful modes with REAL system & browser hardware metrics:
 *   1. 'logo' (Boot Screen): Sudeep monogram medallion + quick terminal tip
 *   2. 'specs' (Hardware Telemetry): Real CPU cores, real RAM estimate, real screen resolution & uptime
 * - Clicking the CRT screen launches/focuses the Terminal
 * - Clicking the floppy drives opens the Files app
 */
// Alive loop commands
const COMMAND_ROSTER = [
  { cmd: 'whoami', output: 'sudeep@workstation' },
  { cmd: 'cat role.txt', output: 'B.E. Comp Eng' },
  { cmd: 'sys.status', output: 'ALL SUBSYSTEMS NOMINAL' },
  { cmd: 'echo $GREET', output: 'Hello Explorer! :)' },
];

export default function RetroComputer({
  onOpenTerminal,
  onOpenFiles,
  openWindowsCount = 0,
  isStandby = false,
  onPowerOn,
  lastAppAction = null,
}) {
  const [activeLed, setActiveLed] = useState(false);
  const [screenMode, setScreenMode] = useState('alive'); // 'alive' | 'specs'
  const [uptimeSeconds, setUptimeSeconds] = useState(0);
  const [loadingEvent, setLoadingEvent] = useState(null);

  // Typewriter command loop state
  const [cmdIndex, setCmdIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Real session stopwatch
  useEffect(() => {
    const timer = setInterval(() => {
      setUptimeSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // React to app openings: flicker Drive A LED and show loading screen
  useEffect(() => {
    if (!lastAppAction) return;
    setLoadingEvent(lastAppAction);
    setActiveLed(true);

    const ledFlicker = setTimeout(() => {
      setActiveLed(false);
    }, 1800);

    const loadReset = setTimeout(() => {
      setLoadingEvent(null);
    }, 2800);

    return () => {
      clearTimeout(ledFlicker);
      clearTimeout(loadReset);
    };
  }, [lastAppAction]);

  // Command typing loop on the CRT screen
  useEffect(() => {
    if (isStandby || loadingEvent || screenMode !== 'alive') return;

    const currentItem = COMMAND_ROSTER[cmdIndex % COMMAND_ROSTER.length];
    const fullCmd = currentItem.cmd;

    // Phase 1: Typing characters
    if (typedChars < fullCmd.length) {
      const typeTimer = setTimeout(() => {
        setTypedChars((c) => c + 1);
      }, 95 + Math.random() * 45);
      return () => clearTimeout(typeTimer);
    }

    // Phase 2: Show result after command is typed
    if (!showResult) {
      const resultTimer = setTimeout(() => {
        setShowResult(true);
      }, 400);
      return () => clearTimeout(resultTimer);
    }

    // Phase 3: Pause and advance to next command
    const advanceTimer = setTimeout(() => {
      setShowResult(false);
      setTypedChars(0);
      setCmdIndex((i) => i + 1);
    }, 3200);

    return () => clearTimeout(advanceTimer);
  }, [typedChars, showResult, cmdIndex, isStandby, loadingEvent, screenMode]);

  const formatUptime = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Real hardware & browser metrics
  const hardwareCores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
  const memoryEstimate =
    typeof navigator !== 'undefined' && navigator.deviceMemory
      ? `${navigator.deviceMemory} GB`
      : '8+ GB';
  const screenResolution =
    typeof window !== 'undefined' ? `${window.screen.width}×${window.screen.height}` : '1920×1080';

  const handleFloppyClick = () => {
    if (isStandby && onPowerOn) {
      onPowerOn();
      return;
    }
    setActiveLed(true);
    setTimeout(() => setActiveLed(false), 800);
    if (onOpenFiles) onOpenFiles();
  };

  const handleScreenClick = () => {
    if (isStandby && onPowerOn) {
      onPowerOn();
      return;
    }
    if (onOpenTerminal) onOpenTerminal();
  };

  const cycleScreen = (e) => {
    e.stopPropagation();
    setScreenMode((prev) => (prev === 'alive' ? 'specs' : 'alive'));
  };

  const currentCmdItem = COMMAND_ROSTER[cmdIndex % COMMAND_ROSTER.length];
  const displayedTypedCmd = currentCmdItem.cmd.slice(0, typedChars);

  return (
    <div
      className={`retro-computer-widget ${isStandby ? 'retro-computer-widget--standby' : ''}`}
      role="region"
      aria-label="Vintage Desktop Computer"
      title={isStandby ? 'Vintage Computer — Click to Power On' : 'Vintage Computer — Click monitor to launch Terminal, click Floppy drive to browse Files'}
    >
      <div className="retro-pc-container">
        {/* CRT Monitor Unit */}
        <div className="retro-pc-monitor">
          {/* Outer Monitor Shell */}
          <div className="retro-pc-monitor-bezel">
            {/* Screen Inner Bezel */}
            <div
              className="retro-pc-screen"
              onClick={handleScreenClick}
              role="button"
              tabIndex={0}
              aria-label={isStandby ? 'CRT Screen - Click to Power On' : 'CRT Screen - Click to open Terminal'}
              onKeyDown={(e) => e.key === 'Enter' && handleScreenClick()}
            >
              {/* CRT Scanline & Phosphor glow */}
              <div className="retro-pc-screen-scanlines" />

              {/* Screen Top status text */}
              <div className="retro-pc-screen-header">
                <span className="retro-pc-prompt-badge">
                  {isStandby
                    ? `SYS_STANDBY // v${OS_VERSION}`
                    : loadingEvent
                    ? 'DRIVE_A // BUSY'
                    : screenMode === 'alive'
                    ? 'SUDEEP-DOS 3.3'
                    : 'SYS_SPECS'}
                </span>
                {!isStandby && (
                  <button
                    type="button"
                    className="retro-pc-screen-switch-btn"
                    onClick={cycleScreen}
                    title="Switch between Terminal Loop and Hardware Specs"
                    aria-label="Switch screen mode"
                  >
                    {screenMode === 'alive' ? 'SPECS' : 'LIVE'}
                  </button>
                )}
              </div>

              {/* State A: Loading notification when an app is launched */}
              {loadingEvent && (
                <div className="retro-pc-loading-display">
                  <div className="retro-pc-load-cmd">
                    A:\&gt; RUN &quot;{loadingEvent.tag}&quot;
                  </div>
                  <div className="retro-pc-load-bar">
                    [████████░░]
                  </div>
                  <div className="retro-pc-load-sub">
                    READING TRACK 42...
                  </div>
                  <div className="retro-pc-load-ready">
                    EXEC: {loadingEvent.label.toUpperCase()}
                  </div>
                </div>
              )}

              {/* State B: Live Interactive Typewriter Loop (When Idle) */}
              {!loadingEvent && screenMode === 'alive' && (
                <div className="retro-pc-alive-display">
                  <div className="retro-pc-alive-line">
                    <span className="retro-pc-alive-prompt">$</span>
                    <span className="retro-pc-alive-cmd">{displayedTypedCmd}</span>
                    <span className="retro-pc-cursor">█</span>
                  </div>
                  {showResult && (
                    <div className="retro-pc-alive-output">
                      &gt; {currentCmdItem.output}
                    </div>
                  )}
                  <div className="retro-pc-alive-footer">
                    <span>TERM: click screen</span>
                  </div>
                </div>
              )}

              {/* State C: Hardware Telemetry Specs */}
              {!loadingEvent && screenMode === 'specs' && (
                <div className="retro-pc-matrix-display">
                  <div className="retro-pc-green-text">
                    OS: Sudeep v{OS_VERSION}<br />
                    CPU: {hardwareCores} Logical Cores<br />
                    RAM: ~{memoryEstimate} Memory<br />
                    DISP: {screenResolution}<br />
                    UPTIME: {formatUptime(uptimeSeconds)}<br />
                    TASKS: {openWindowsCount} Windows<br />
                    &gt; ready_
                  </div>
                </div>
              )}
            </div>

            {/* Monitor Control Knobs & Badge on the right */}
            <div className="retro-pc-monitor-controls">
              <div
                className="retro-pc-knob"
                title="Brightness knob"
                onClick={cycleScreen}
              />
              <div
                className="retro-pc-knob"
                title="Contrast knob"
                onClick={cycleScreen}
              />
              <div
                className="retro-pc-monitor-power-btn"
                title="CRT Power"
                onClick={handleScreenClick}
              />
            </div>
          </div>
        </div>

        {/* Desktop Chassis Unit (Dual 5.25" Floppy Drives + Vents) */}
        <div className="retro-pc-chassis">
          {/* Left: Cooling Vents & Power Switch */}
          <div className="retro-pc-chassis-left">
            <div className="retro-pc-badge-tag">
              <div className="retro-pc-badge-icon" />
              <span>SUDEEP-PC</span>
              <span className="retro-pc-pwr-indicator" title="System Power: ON (Nominal)">
                <span className="retro-pc-pwr-led" />
                <span className="retro-pc-pwr-text">PWR</span>
              </span>
            </div>
            <div className="retro-pc-vents">
              <span /><span /><span /><span /><span />
              <span /><span /><span /><span /><span />
              <span /><span /><span /><span /><span />
            </div>
          </div>

          {/* Right: Dual Floppy Drives (5.25 inch) */}
          <div className="retro-pc-chassis-right">
            {/* Floppy Drive A: */}
            <div
              className="retro-pc-floppy-bay"
              onClick={handleFloppyClick}
              role="button"
              tabIndex={0}
              aria-label="Floppy Drive A: Click to open file manager"
              title="Floppy Drive A: (Click to open Files)"
              onKeyDown={(e) => e.key === 'Enter' && handleFloppyClick()}
            >
              <div className="retro-pc-floppy-label">DRIVE A:</div>
              <div className="retro-pc-floppy-slot">
                <div className="retro-pc-floppy-latch" />
                <div
                  className={`retro-pc-led ${
                    activeLed
                      ? 'retro-pc-led--active'
                      : isStandby
                      ? 'retro-pc-led--standby-pulse'
                      : 'retro-pc-led--ambient'
                  }`}
                />
              </div>
            </div>

            {/* Floppy Drive B: */}
            <div
              className="retro-pc-floppy-bay"
              onClick={handleFloppyClick}
              role="button"
              tabIndex={0}
              aria-label="Floppy Drive B: Click to open file manager"
              title="Floppy Drive B: (Click to open Files)"
              onKeyDown={(e) => e.key === 'Enter' && handleFloppyClick()}
            >
              <div className="retro-pc-floppy-label">DRIVE B:</div>
              <div className="retro-pc-floppy-slot">
                <div className="retro-pc-floppy-latch" />
                <div className={`retro-pc-led ${isStandby ? 'retro-pc-led--standby-amber' : ''}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Mechanical Keyboard Sitting in Front */}
        <div
          className="retro-pc-keyboard"
          onClick={isStandby && onPowerOn ? onPowerOn : undefined}
          style={isStandby ? { cursor: 'pointer' } : undefined}
          title={isStandby ? 'Click keyboard to power on' : undefined}
        >
          <div className="retro-pc-keyboard-top-lip" />
          <div className="retro-pc-keys-grid">
            <div className="retro-pc-keyrow">
              <span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
            </div>
            <div className="retro-pc-keyrow">
              <span className="key-wide" /><span /><span /><span /><span /><span /><span /><span /><span /><span className="key-wide" />
            </div>
            <div className="retro-pc-keyrow">
              <span className="key-wide" /><span /><span /><span className="key-space" /><span /><span /><span className="key-wide" />
            </div>
          </div>
          <div className="retro-pc-numpad">
            <span /><span /><span /><span />
            <span /><span /><span /><span />
          </div>
        </div>
      </div>
    </div>
  );
}
