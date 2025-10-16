import Database from 'better-sqlite3';
import path from 'node:path';
import { app } from 'electron';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { items } from './drizzle/schema';

const dbPath = path.join(app.getPath('userData'), 'data.db');
const sqlite = new Database(dbPath);

sqlite.exec(`
CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL
)`);

export const db = drizzle(sqlite);

export function listItems() {
  return db.select().from(items).all();
}

export function addItem(name: string) {
  const createdAt = new Date().toISOString();
  const info = sqlite.prepare('INSERT INTO items (name, created_at) VALUES (?, ?)').run(name, createdAt);
  return { id: Number(info.lastInsertRowid), name, createdAt };
}