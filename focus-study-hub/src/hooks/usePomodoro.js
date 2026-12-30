import { useCallback, useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';

const MODES = {
  focus: { label: 'Focus', seconds: 25 * 60 },
  break: { label: 'Break', seconds: 5 * 60 },
};

export function usePomodoro() {
  const [mode, setMode] = useState('focus');
  const [secondsLeft, setSecondsLeft] = useState(MODES.focus.seconds);
  const [isRunning, setIsRunning] = useState(false);

  const sessionCount = useLiveQuery(
    () => db.sessions.where('mode').equals('focus').count(),
    [],
    0
  );

  const toggleRun = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  // Countdown loop
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRunning(false);

          if (mode === 'focus') {
            db.sessions.add({
              completedAt: Date.now(),
              mode: 'focus',
            });
            setMode('break');
            return MODES.break.seconds;
          } else {
            setMode('focus');
            return MODES.focus.seconds;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, mode]);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');
  const formattedTime = `${minutes}:${seconds}`;

  // Live browser tab title
  useEffect(() => {
    if (isRunning) {
      document.title = `${formattedTime} · ${MODES[mode].label} | Study Hub`;
    } else {
      document.title = 'Focus & Study Hub';
    }
    return () => {
      document.title = 'Focus & Study Hub';
    };
  }, [isRunning, formattedTime, mode]);

  // Spacebar shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        toggleRun();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleRun]);

  const switchMode = (nextMode) => {
    setIsRunning(false);
    setMode(nextMode);
    setSecondsLeft(MODES[nextMode].seconds);
  };

  const reset = () => {
    setIsRunning(false);
    setSecondsLeft(MODES[mode].seconds);
  };

  const totalSeconds = MODES[mode].seconds;
  const progress = (totalSeconds - secondsLeft) / totalSeconds;

  return {
    mode,
    formattedTime,
    progress,
    isRunning,
    sessionCount,
    toggleRun,
    reset,
    switchMode,
  };
}