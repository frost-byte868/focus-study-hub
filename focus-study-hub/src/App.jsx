import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useTheme } from './hooks/useTheme';
import { db } from './db/database';
import { Navbar } from './components/Navbar';
import { PomodoroTimer } from './components/PomodoroTimer';
import { KanbanBoard } from './components/KanbanBoard';
import { Scratchpad } from './components/Scratchpad';
import { BackupControls } from './components/BackupControls';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('all');

  const completedSessions = useLiveQuery(
    () => db.sessions.where('mode').equals('focus').count(),
    [],
    0
  );

  const doneTasks = useLiveQuery(
    () => db.tasks.where('status').equals('done').count(),
    [],
    0
  );

  return (
    <div className="min-h-screen bg-white text-[#181818] dark:bg-[#000000] dark:text-white">
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <main id="main-content" className="mx-auto max-w-6xl px-4 py-8">
        {/* Workspace Header */}
        <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-[680px]">
            <h1 className="heading-3 bg-gradient-to-r from-[#000000] to-[#666666] bg-clip-text text-transparent dark:from-[#FFFFFF] dark:to-[#9B9B9B]">
              Focus and Study Hub
            </h1>
            <p className="body-5 mt-2 text-neutral-600 dark:text-neutral-400">
              Everything stays private and offline inside your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 dark:border-[#313131] dark:bg-[#181818]">
              <span className="caption-4 block text-neutral-500 dark:text-neutral-400">
                Focus sessions
              </span>
              <span className="title-3 font-mono text-[#181818] dark:text-white">
                {completedSessions}
              </span>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 dark:border-[#313131] dark:bg-[#181818]">
              <span className="caption-4 block text-neutral-500 dark:text-neutral-400">
                Tasks done
              </span>
              <span className="title-3 font-mono text-[#181818] dark:text-white">
                {doneTasks}
              </span>
            </div>

            <BackupControls />
          </div>
        </section>

        {/* Active View */}
        <div key={activeSection} className="animate-view-enter">
          {activeSection === 'all' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <PomodoroTimer />
              </div>
              <div className="lg:col-span-7">
                <Scratchpad />
              </div>
              <div className="lg:col-span-12">
                <KanbanBoard />
              </div>
            </div>
          )}

          {activeSection === 'focus' && (
            <div className="mx-auto max-w-2xl">
              <PomodoroTimer />
            </div>
          )}

          {activeSection === 'kanban' && <KanbanBoard />}

          {activeSection === 'notes' && <Scratchpad />}
        </div>
      </main>
    </div>
  );
}