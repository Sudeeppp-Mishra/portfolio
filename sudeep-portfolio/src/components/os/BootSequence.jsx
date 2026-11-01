import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OS_VERSION } from '../../data/portfolioData.js';

/**
 * BootSequence — Authentic vintage PC power-on & BIOS POST sequence.
 * 
 * Timings:
 * - 0 to 0.3s: Power-on flash & chassis shake
 * - 0.3 to 0.9s: CRT turn-on line collapse & vertical beam expansion
 * - 0.9 to 2.2s: BIOS POST memory check, drive detection, progress bar
 * - 2.2 to 2.8s: Guest login sequence
 * - 2.8 to 3.5s: Desktop glitch reveal
 * 
 * Tunable constants at the top for easy speed adjustments.
 */
export const BOOT_TIMINGS = {
  powerOn: 300,
  crtExpand: 600,
  postDuration: 1300,
  loginDuration: 600,
  revealDuration: 700,
  total: 3500,
};

const SESSION_KEY = 'sudeep_workstation_has_booted';

/** Sound stub: currently no-op, ready for retro audio sound effects */
export function playSound(type) {
  // Reserved for vintage CRT turn-on click & drive seek clicks
}

export function getHasBootedSession() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setHasBootedSession(val = true) {
  try {
    sessionStorage.setItem(SESSION_KEY, String(val));
  } catch {}
}

export function clearBootSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {}
}

export default function BootSequence({ onComplete, force = false }) {
  // Stages: 'poweron' | 'crt' | 'post' | 'login' | 'reveal' | 'done'
  const [stage, setStage] = useState('poweron');
  const [postLines, setPostLines] = useState([]);
  const [progressCount, setProgressCount] = useState(0);
  const [loginStep, setLoginStep] = useState(0); // 0: none, 1: "login: guest", 2: "Welcome, guest."

  const isSkippedRef = useRef(false);
  const canSkipRef = useRef(false);
  const timersRef = useRef([]);

  const addTimer = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const handleSkip = useCallback(() => {
    if (!canSkipRef.current || isSkippedRef.current) return;
    isSkippedRef.current = true;
    clearAllTimers();
    setHasBootedSession(true);
    onComplete?.();
  }, [clearAllTimers, onComplete]);

  // Grace period before skip is allowed (prevents unlocking click/keypress from immediately skipping)
  useEffect(() => {
    const t = setTimeout(() => {
      canSkipRef.current = true;
    }, 250);
    return () => clearTimeout(t);
  }, []);

  // Check reduced motion
  useEffect(() => {
    const prefersReducedMotion =
      !force &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      handleSkip();
      return;
    }

    // 1. Power-on flash
    playSound('poweron');
    setStage('poweron');

    // 2. CRT Beam Expand
    addTimer(() => {
      setStage('crt');
    }, BOOT_TIMINGS.powerOn);

    // 3. POST Sequence
    addTimer(() => {
      setStage('post');
      setPostLines([`SUDEEP-PC BIOS v${OS_VERSION}`]);

      addTimer(() => {
        setPostLines((prev) => [...prev, 'Memory test ........ 640K OK']);
      }, 350);

      addTimer(() => {
        setPostLines((prev) => [...prev, 'Detecting drives ... A: B: OK']);
      }, 700);

      addTimer(() => {
        setPostLines((prev) => [...prev, 'Loading SUDEEP-OS ...']);
        // Chunked progress bar fills: [██████████]
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach((chunk, i) => {
          addTimer(() => setProgressCount(chunk), 50 * i);
        });
      }, 1050);
    }, BOOT_TIMINGS.powerOn + BOOT_TIMINGS.crtExpand);

    // 4. Guest Login
    addTimer(() => {
      setStage('login');
      setLoginStep(1); // "login: guest"

      addTimer(() => {
        setLoginStep(2); // "Welcome, guest."
      }, 350);
    }, BOOT_TIMINGS.powerOn + BOOT_TIMINGS.crtExpand + BOOT_TIMINGS.postDuration);

    // 5. Desktop Reveal Glitch
    addTimer(() => {
      setStage('reveal');
    }, BOOT_TIMINGS.powerOn + BOOT_TIMINGS.crtExpand + BOOT_TIMINGS.postDuration + BOOT_TIMINGS.loginDuration);

    // 6. Complete
    addTimer(() => {
      setHasBootedSession(true);
      onComplete?.();
    }, BOOT_TIMINGS.total);

    return () => clearAllTimers();
  }, [addTimer, clearAllTimers, handleSkip, onComplete]);

  // Global keydown / click listener to skip anytime
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
      handleSkip();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSkip]);

  const progressBarStr = `[${'█'.repeat(progressCount)}${'░'.repeat(Math.max(0, 10 - progressCount))}]`;

  return (
    <div
      className="retro-boot-overlay"
      onClick={handleSkip}
      role="presentation"
      aria-label="Workstation Boot Sequence - Click or press any key to skip"
    >
      {/* 1. Power-on flash bloom */}
      {stage === 'poweron' && (
        <motion.div
          className="retro-boot-flash"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.95, 0.2, 0] }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      )}

      {/* 2. CRT Screen Beam Turn-on */}
      {stage === 'crt' && (
        <motion.div
          className="retro-boot-crt-beam"
          initial={{ scaleY: 0.005, opacity: 0.9, filter: 'brightness(3)' }}
          animate={{ scaleY: [0.005, 0.01, 1], opacity: [0.9, 1, 1], filter: ['brightness(3)', 'brightness(2)', 'brightness(1)'] }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      )}

      {/* 3. POST & Login Terminal Display */}
      {(stage === 'post' || stage === 'login' || stage === 'reveal') && (
        <motion.div
          className={`retro-boot-terminal ${stage === 'reveal' ? 'retro-boot-terminal--glitch' : ''}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === 'reveal' ? [1, 0.4, 0.9, 0] : 1 }}
          transition={stage === 'reveal' ? { duration: 0.65, ease: 'easeInOut' } : { duration: 0.1 }}
        >
          <div className="retro-boot-terminal-body">
            {/* BIOS POST lines */}
            {postLines.map((line, idx) => (
              <div key={idx} className="retro-boot-line">
                <span className="retro-boot-prompt">&gt;</span> {line}
              </div>
            ))}

            {/* Progress bar */}
            {progressCount > 0 && (
              <div className="retro-boot-line retro-boot-line--progress">
                <span className="retro-boot-prompt">&gt;</span> PROGRESS: {progressBarStr}
              </div>
            )}

            {/* Guest Login */}
            {loginStep >= 1 && (
              <div className="retro-boot-line retro-boot-line--login">
                <span className="retro-boot-prompt">&gt;</span> login: <span className="retro-boot-highlight">guest</span>
              </div>
            )}

            {loginStep >= 2 && (
              <div className="retro-boot-line retro-boot-line--welcome">
                <span className="retro-boot-prompt">&gt;</span> Welcome, guest. Initializing graphical workstation...
              </div>
            )}

            {/* Blinking block cursor */}
            <span className="retro-boot-cursor">█</span>
          </div>
        </motion.div>
      )}

      {/* Skip Hint */}
      <div className="retro-boot-skip-hint">
        <span className="retro-boot-skip-desktop">PRESS ANY KEY OR CLICK TO SKIP</span>
        <span className="retro-boot-skip-mobile">TAP ANYWHERE TO SKIP</span>
        <span className="retro-boot-skip-key">↵</span>
      </div>
    </div>
  );
}
