import { Moon, Sun, Timer } from '@phosphor-icons/react';

export function Navbar({ theme, toggleTheme, activeSection, onSelectSection }) {
  const navItems = [
    { id: 'all', label: 'All' },
    { id: 'focus', label: 'Focus' },
    { id: 'kanban', label: 'Board' },
    { id: 'notes', label: 'Notes' },
  ];

  return (
    <header className="sticky top-4 z-50 flex justify-center px-3">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 button-sm rounded-lg bg-[#181818] text-white dark:bg-white dark:text-[#181818]"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className="flex max-w-full items-center gap-2 rounded-2xl border border-neutral-200 bg-white/80 p-2 backdrop-blur-md dark:border-[#313131] dark:bg-[#181818]/80 sm:gap-3"
      >
        <div className="flex items-center gap-2 px-1 sm:px-2">
          <Timer size={20} weight="bold" className="shrink-0 text-[#181818] dark:text-white" />
          <span className="title-4 hidden text-[#181818] dark:text-white sm:inline">
            Study Hub
          </span>
        </div>

        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`button-sm rounded-lg px-2.5 py-1.5 transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:focus-visible:outline-white sm:px-3 sm:py-2 ${
                  isActive
                    ? 'bg-[#181818] text-white dark:bg-white dark:text-[#181818]'
                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-[#181818] dark:text-neutral-400 dark:hover:bg-[#272727] dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="flex shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white p-2 text-[#181818] transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-100 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:border-[#313131] dark:bg-[#272727] dark:text-white dark:hover:bg-[#313131] dark:focus-visible:outline-white"
        >
          {theme === 'dark' ? <Sun size={18} weight="bold" /> : <Moon size={18} weight="bold" />}
        </button>
      </nav>
    </header>
  );
}