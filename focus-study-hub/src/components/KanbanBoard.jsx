import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Plus } from '@phosphor-icons/react';
import { db } from '../db/database';
import { KanbanCard } from './KanbanCard';

const COLUMNS = [
  { id: 'todo', label: 'To Do', emptyText: 'Add your first study task above.' },
  { id: 'doing', label: 'Doing', emptyText: 'Move a task here when you start.' },
  { id: 'done', label: 'Done', emptyText: 'Completed tasks appear here.' },
];

export function KanbanBoard() {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const tasks = useLiveQuery(
    () => db.tasks.orderBy('createdAt').reverse().toArray(),
    [],
    []
  );

  const handleAddTask = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();

    if (!trimmed) {
      setError('Enter a task title before adding.');
      return;
    }

    await db.tasks.add({
      title: trimmed,
      status: 'todo',
      createdAt: Date.now(),
    });

    setTitle('');
    setError('');
  };

  const handleMoveTask = async (id, nextStatus) => {
    await db.tasks.update(id, { status: nextStatus });
  };

  const handleDeleteTask = async (id) => {
    await db.tasks.delete(id);
  };

  return (
    <section
      aria-labelledby="kanban-heading"
      className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-[#313131] dark:bg-[#181818]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="kanban-heading" className="title-2 text-[#181818] dark:text-white">
            Task board
          </h2>
          <p className="caption-2 text-neutral-600 dark:text-neutral-400">
            Track study tasks across three stages locally
          </p>
        </div>

        <span className="caption-3 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-[#181818] dark:border-[#313131] dark:bg-[#1F1F1F] dark:text-white">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleAddTask} noValidate className="mt-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor="new-task-input" className="sr-only">
            New task title
          </label>
          <input
            id="new-task-input"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
            placeholder="Write a study task"
            className="body-5 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-[#181818] placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:border-[#313131] dark:bg-[#1F1F1F] dark:text-white dark:placeholder:text-neutral-400 dark:focus-visible:outline-white"
          />
          <button
            type="submit"
            className="button-md inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#181818] text-white transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#313131] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:bg-white dark:text-[#181818] dark:hover:bg-neutral-200 dark:focus-visible:outline-white"
          >
            <Plus size={18} weight="bold" />
            <span>Add task</span>
          </button>
        </div>

        {error && (
          <p role="alert" className="caption-2 mt-2 text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </form>

      {/* Three Columns */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {COLUMNS.map((col) => {
          const columnTasks = tasks.filter((t) => t.status === col.id);

          return (
            <div
              key={col.id}
              className="flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-[#313131] dark:bg-[#1F1F1F]"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="title-4 text-[#181818] dark:text-white">{col.label}</h3>
                <span className="caption-4 rounded-md border border-neutral-200 bg-white px-2 py-0.5 text-neutral-600 dark:border-[#313131] dark:bg-[#272727] dark:text-neutral-300">
                  {columnTasks.length}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3">
                {columnTasks.length === 0 ? (
                  <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-neutral-300 p-4 text-center dark:border-[#313131]">
                    <p className="caption-2 text-neutral-500 dark:text-neutral-400">
                      {col.emptyText}
                    </p>
                  </div>
                ) : (
                  columnTasks.map((task) => (
                    <KanbanCard
                      key={task.id}
                      task={task}
                      onMove={handleMoveTask}
                      onDelete={handleDeleteTask}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}