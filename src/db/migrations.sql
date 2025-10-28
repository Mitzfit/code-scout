BEGIN;

CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,
  ip TEXT,
  user_agent TEXT,
  method TEXT,
  path TEXT,
  status INTEGER,
  duration_ms REAL
);

CREATE TABLE IF NOT EXISTS repositories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  platform TEXT NOT NULL,
  repo_full_name TEXT NOT NULL,
  url TEXT NOT NULL,
  description TEXT,
  stars INTEGER DEFAULT 0,
  forks INTEGER DEFAULT 0,
  language TEXT,
  last_indexed_ts TEXT,
  UNIQUE(platform, repo_full_name)
);

CREATE TABLE IF NOT EXISTS repo_embeddings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  repository_id INTEGER NOT NULL,
  vector BLOB NOT NULL,
  provider TEXT NOT NULL,
  FOREIGN KEY(repository_id) REFERENCES repositories(id) ON DELETE CASCADE
);

COMMIT;
