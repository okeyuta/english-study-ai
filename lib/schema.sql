-- ユーザーテーブル
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  image TEXT,
  provider TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 学習設定テーブル
CREATE TABLE IF NOT EXISTS learning_settings (
  user_id TEXT PRIMARY KEY,
  goal TEXT,
  daily_target INTEGER DEFAULT 30,
  difficulty TEXT DEFAULT 'intermediate',
  contents TEXT, -- JSON形式
  topics TEXT, -- JSON形式
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 学習記録テーブル
CREATE TABLE IF NOT EXISTS study_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  date TEXT NOT NULL,
  study_time INTEGER DEFAULT 0,
  words_learned INTEGER DEFAULT 0,
  grammar_exercises INTEGER DEFAULT 0,
  reading_passages INTEGER DEFAULT 0,
  exam_type TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- タスクテーブル
CREATE TABLE IF NOT EXISTS tasks (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'todo',
  due_date TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 長文保存テーブル
CREATE TABLE IF NOT EXISTS reading_passages (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT,
  passage TEXT NOT NULL,
  panels TEXT, -- JSON形式
  exam_type TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
