import { ArrowCounterClockwise, CheckCircle, Pause, Play } from '@phosphor-icons/react';
import { usePomodoro } from '../hooks/usePomodoro';

const RING_RADIUS = 104;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function PomodoroTimer() {
  const {
    mode,
    formattedTime,
    progress,
    isRunning,
    sessionCount,
    toggleRun,
    reset,
    switchMode,
  } = usePomodoro();

  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <section
      aria-labelledby="pomodoro-heading"
      className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-[#313131] dark:bg-[#181818]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="pomodoro-heading" className="title-2 text-[#181818] dark:text-white">
            Pomodoro timer
          </h2>
          <p className="caption-2 text-neutral-600 dark:text-neutral-400">
            Work in 25 minute blocks with 5 minute breaks
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 dark:border-[#313131] dark:bg-[#1F1F1F]">
          <CheckCircle size={16} weight="bold" className="text-[#181818] dark:text-white" />
          <span className="caption-3 text-[#181818] dark:text-white">
            {sessionCount} {sessionCount === 1 ? 'session' : 'sessions'}
          </span>
        </div>
      </div>

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Timer mode"
        className="mt-6 inline-flex rounded-xl border border-neutral-200 bg-neutral-50 p-1 dark:border-[#313131] dark:bg-[#1F1F1F]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'focus'}
          onClick={() => switchMode('focus')}
          className={`button-sm rounded-lg transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:focus-visible:outline-white ${
            mode === 'focus'
              ? 'bg-[#181818] text-white dark:bg-white dark:text-[#181818]'
              : 'text-neutral-600 hover:text-[#181818] dark:text-neutral-400 dark:hover:text-white'
          }`}
        >
          Focus 25m
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'break'}
          onClick={() => switchMode('break')}
          className={`button-sm rounded-lg transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:focus-visible:outline-white ${
            mode === 'break'
              ? 'bg-[#181818] text-white dark:bg-white dark:text-[#181818]'
              : 'text-neutral-600 hover:text-[#181818] dark:text-neutral-400 dark:hover:text-white'
          }`}
        >
          Break 5m
        </button>
      </div>

      {/* Circular Progress Ring + Countdown */}
      <div className="my-6 flex justify-center">
        <div className="relative flex h-60 w-60 items-center justify-center">
          <svg
            className="h-full w-full -rotate-90"
            viewBox="0 0 240 240"
            aria-hidden="true"
          >
            <circle
              cx="120"
              cy="120"
              r={RING_RADIUS}
              fill="none"
              strokeWidth="6"
              className="stroke-neutral-200 dark:stroke-[#272727]"
            />
            <circle
              cx="120"
              cy="120"
              r={RING_RADIUS}
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              className="stroke-[#181818] transition-[stroke-dashoffset] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:stroke-white"
            />
          </svg>

          <div className="absolute flex flex-col items-center">
            <span
              aria-live="off"
              className="heading-2 font-mono tracking-tight text-[#181818] tabular-nums dark:text-white"
            >
              {formattedTime}
            </span>
            <span className="caption-4 mt-1 text-neutral-500 dark:text-neutral-400">
              {mode === 'focus' ? 'Focus session' : 'Short break'}
            </span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={toggleRun}
            className="button-md inline-flex items-center gap-2 rounded-lg bg-[#181818] text-white transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#313131] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:bg-white dark:text-[#181818] dark:hover:bg-neutral-200 dark:focus-visible:outline-white"
          >
            {isRunning ? <Pause size={18} weight="bold" /> : <Play size={18} weight="bold" />}
            <span>{isRunning ? 'Pause' : 'Start'}</span>
          </button>

          <button
            type="button"
            onClick={reset}
            aria-label="Reset timer"
            className="button-md inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white text-[#181818] transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-100 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:border-[#313131] dark:bg-[#272727] dark:text-white dark:hover:bg-[#313131] dark:focus-visible:outline-white"
          >
            <ArrowCounterClockwise size={18} weight="bold" />
            <span>Reset</span>
          </button>
        </div>

        <p className="caption-5 text-neutral-500 dark:text-neutral-400">
          Press Space to start or pause
        </p>
      </div>
    </section>
  );
}