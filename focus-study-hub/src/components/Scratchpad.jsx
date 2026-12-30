import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Check, Eye, NotePencil, Trash } from '@phosphor-icons/react';
import { db } from '../db/database';

const NOTE_ID = 'main-scratchpad';

export function Scratchpad() {
  const [content, setContent] = useState('');
  const [mode, setMode] = useState('write');
  const [saveState, setSaveState] = useState('saved');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved note from IndexedDB on mount
  useEffect(() => {
    let active = true;
    db.notes.get(NOTE_ID).then((record) => {
      if (active && record?.content) {
        setContent(record.content);
      }
      if (active) setIsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Debounced auto-save to IndexedDB
  useEffect(() => {
    if (!isLoaded) return;

    setSaveState('saving');
    const timer = setTimeout(async () => {
      await db.notes.put({
        id: NOTE_ID,
        content,
        updatedAt: Date.now(),
      });
      setSaveState('saved');
    }, 400);

    return () => clearTimeout(timer);
  }, [content, isLoaded]);

  const handleClear = async () => {
    setContent('');
    await db.notes.put({
      id: NOTE_ID,
      content: '',
      updatedAt: Date.now(),
    });
    setSaveState('saved');
  };

  return (
    <section
      aria-labelledby="scratchpad-heading"
      className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-[#313131] dark:bg-[#181818]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="scratchpad-heading" className="title-2 text-[#181818] dark:text-white">
            Markdown scratchpad
          </h2>
          <p className="caption-2 text-neutral-600 dark:text-neutral-400">
            Notes save automatically in your browser
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span
            aria-live="polite"
            className="caption-3 inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-neutral-600 dark:border-[#313131] dark:bg-[#1F1F1F] dark:text-neutral-300"
          >
            <Check size={14} weight="bold" />
            <span>{saveState === 'saving' ? 'Saving' : 'Saved locally'}</span>
          </span>

          <button
            type="button"
            onClick={handleClear}
            disabled={!content}
            aria-label="Clear scratchpad"
            className="button-sm inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white text-neutral-600 transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-100 hover:text-red-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:border-[#313131] dark:bg-[#272727] dark:text-neutral-300 dark:hover:bg-[#313131] dark:hover:text-red-400 dark:focus-visible:outline-white"
          >
            <Trash size={16} weight="bold" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Write / Preview Switcher */}
      <div
        role="tablist"
        aria-label="Scratchpad view"
        className="mt-6 inline-flex rounded-xl border border-neutral-200 bg-neutral-50 p-1 dark:border-[#313131] dark:bg-[#1F1F1F]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'write'}
          onClick={() => setMode('write')}
          className={`button-sm inline-flex items-center gap-1.5 rounded-lg transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:focus-visible:outline-white ${
            mode === 'write'
              ? 'bg-[#181818] text-white dark:bg-white dark:text-[#181818]'
              : 'text-neutral-600 hover:text-[#181818] dark:text-neutral-400 dark:hover:text-white'
          }`}
        >
          <NotePencil size={16} weight="bold" />
          <span>Write</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'preview'}
          onClick={() => setMode('preview')}
          className={`button-sm inline-flex items-center gap-1.5 rounded-lg transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:focus-visible:outline-white ${
            mode === 'preview'
              ? 'bg-[#181818] text-white dark:bg-white dark:text-[#181818]'
              : 'text-neutral-600 hover:text-[#181818] dark:text-neutral-400 dark:hover:text-white'
          }`}
        >
          <Eye size={16} weight="bold" />
          <span>Preview</span>
        </button>
      </div>

      {/* Editor or Preview Surface */}
      <div className="mt-4">
        {mode === 'write' ? (
          <div>
            <label htmlFor="markdown-editor" className="sr-only">
              Markdown notes
            </label>
            <textarea
              id="markdown-editor"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="# Study notes&#10;&#10;Write formulas, summaries, or quick reminders here."
              rows={14}
              className="body-5 w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50 p-4 font-mono text-[#181818] placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:border-[#313131] dark:bg-[#1F1F1F] dark:text-white dark:placeholder:text-neutral-400 dark:focus-visible:outline-white"
            />
          </div>
        ) : (
          <div className="min-h-[340px] rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-[#313131] dark:bg-[#1F1F1F]">
            {content.trim() ? (
              <div className="space-y-3 text-[#181818] dark:text-white [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:text-lg [&_h3]:font-medium [&_p]:text-sm [&_p]:leading-6 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_code]:rounded [&_code]:bg-neutral-200 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs dark:[&_code]:bg-[#272727] [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-neutral-200 [&_pre]:p-3 dark:[&_pre]:bg-[#272727]">
                <ReactMarkdown>{content}</ReactMarkdown>
              </div>
            ) : (
              <div className="flex h-[300px] items-center justify-center text-center">
                <p className="caption-2 text-neutral-500 dark:text-neutral-400">
                  Nothing to preview yet. Switch to Write to start taking notes.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}