import { useRef, useState } from 'react';
import { DownloadSimple, UploadSimple } from '@phosphor-icons/react';
import { db } from '../db/database';

export function BackupControls() {
  const fileInputRef = useRef(null);
  const [status, setStatus] = useState(null);

  const showStatus = (type, message) => {
    setStatus({ type, message });
    setTimeout(() => setStatus(null), 4000);
  };

  const handleExport = async () => {
    try {
      const [tasks, notes, sessions] = await Promise.all([
        db.tasks.toArray(),
        db.notes.toArray(),
        db.sessions.toArray(),
      ]);

      const payload = {
        version: 1,
        exportedAt: new Date().toISOString(),
        data: { tasks, notes, sessions },
      };

      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `study-hub-backup-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      URL.revokeObjectURL(url);

      showStatus('success', 'Backup downloaded.');
    } catch {
      showStatus('error', 'Export failed. Try again.');
    }
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);

      if (
        !parsed?.data ||
        !Array.isArray(parsed.data.tasks) ||
        !Array.isArray(parsed.data.notes) ||
        !Array.isArray(parsed.data.sessions)
      ) {
        showStatus('error', 'Import failed. Choose a valid Study Hub backup file.');
        return;
      }

      await db.transaction('rw', db.tasks, db.notes, db.sessions, async () => {
        await db.tasks.clear();
        await db.notes.clear();
        await db.sessions.clear();

        if (parsed.data.tasks.length) await db.tasks.bulkPut(parsed.data.tasks);
        if (parsed.data.notes.length) await db.notes.bulkPut(parsed.data.notes);
        if (parsed.data.sessions.length) await db.sessions.bulkPut(parsed.data.sessions);
      });

      showStatus('success', 'Backup restored.');
    } catch {
      showStatus('error', 'Import failed. The file could not be read.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleExport}
          className="button-sm inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white text-[#181818] transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-100 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:border-[#313131] dark:bg-[#181818] dark:text-white dark:hover:bg-[#272727] dark:focus-visible:outline-white"
        >
          <DownloadSimple size={16} weight="bold" />
          <span>Export</span>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="button-sm inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white text-[#181818] transition-[transform,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-neutral-100 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181818] dark:border-[#313131] dark:bg-[#181818] dark:text-white dark:hover:bg-[#272727] dark:focus-visible:outline-white"
        >
          <UploadSimple size={16} weight="bold" />
          <span>Import</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleImport}
          className="hidden"
          aria-label="Import backup file"
        />
      </div>

      {status && (
        <p
          role={status.type === 'error' ? 'alert' : 'status'}
          className={`caption-4 ${
            status.type === 'error'
              ? 'text-red-600 dark:text-red-400'
              : 'text-neutral-600 dark:text-neutral-300'
          }`}
        >
          {status.message}
        </p>
      )}
    </div>
  );
}