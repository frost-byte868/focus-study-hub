import { ArrowLeft, ArrowRight, Trash } from '@phosphor-icons/react';

export function KanbanCard({ task, onMove, onDelete }) {
  const canMoveLeft = task.status !== 'todo';
  const canMoveRight = task.status !== 'done';

  const prevStatus = task.status === 'done' ? 'doing' : 'todo';
  const nextStatus = task.status === 'todo' ? 'doing' : 'done';

  return (
    <article className="rounded-xl border border-neutral-200 bg-white p-3 transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-[#313131] dark:bg-[#272727]">
      <p className="body-5 text-[#181818] dark:text-white">{task.title}</p>

      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={!canMoveLeft}
            onClick={() => onMove(task.id, prevStatus)}
            aria-label="Move task left"
            className="flex items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 p-1.5 text-[#181818] transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-100 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:border-[#313131] dark:bg-[#1F1F1F] dark:text-white dark:hover:bg-[#313131] dark:focus-visible:outline-white"
          >
            <ArrowLeft size={14} weight="bold" />
          </button>

          <button
            type="button"
            disabled={!canMoveRight}
            onClick={() => onMove(task.id, nextStatus)}
            aria-label="Move task right"
            className="flex items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 p-1.5 text-[#181818] transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-100 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:border-[#313131] dark:bg-[#1F1F1F] dark:text-white dark:hover:bg-[#313131] dark:focus-visible:outline-white"
          >
            <ArrowRight size={14} weight="bold" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
          className="flex items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 p-1.5 text-neutral-600 transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-100 hover:text-red-600 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:border-[#313131] dark:bg-[#1F1F1F] dark:text-neutral-400 dark:hover:bg-[#313131] dark:hover:text-red-400 dark:focus-visible:outline-white"
        >
          <Trash size={14} weight="bold" />
        </button>
      </div>
    </article>
  );
}