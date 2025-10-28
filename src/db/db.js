import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import fs from 'fs';
import path from 'path';
import { env } from '../config.js';

let _db;

export async function initDb() {
  const dir = path.dirname(env.DB_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  _db = await open({ filename: env.DB_FILE, driver: sqlite3.Database });
  _db.execSync = (sql) => _db.exec(sql);
  _db.prepare = (sql) => _db.getDatabaseInstance().prepare(sql);
  return _db;
}

export async function migrate() {
  const sql = fs.readFileSync(new URL('./migrations.sql', import.meta.url), 'utf8');
  await _db.exec(sql);
}

export const db = {
  run: (...args) => _db.run(...args),
  get: (...args) => _db.get(...args),
  all: (...args) => _db.all(...args),
  prepare: (...args) => _db.prepare(...args),
  exec: (...args) => _db.exec(...args),
};
