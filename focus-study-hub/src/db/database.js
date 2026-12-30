import Dexie from 'dexie';

export const db = new Dexie('FocusStudyHubDB');

db.version(1).stores({
  tasks: '++id, title, status, createdAt',
  notes: 'id, updatedAt',
  sessions: '++id, completedAt, mode',
});