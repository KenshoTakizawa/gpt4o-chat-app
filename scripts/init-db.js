#!/usr/bin/env node

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// データディレクトリの作成
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// データベースファイルのパス
const dbPath = path.join(dataDir, 'chat.db');

// データベース接続
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('データベース接続エラー:', err.message);
    process.exit(1);
  }
  console.log('SQLiteデータベースに接続しました。');
});

// テーブル作成SQL
const createTables = () => {
  // ユーザー情報テーブル
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT UNIQUE NOT NULL,
      name TEXT,
      preferences TEXT,
      personality_traits TEXT,
      interests TEXT,
      conversation_style TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('usersテーブル作成エラー:', err.message);
    } else {
      console.log('✓ usersテーブルを作成しました。');
    }
  });

  // 会話セッションテーブル
  db.run(`
    CREATE TABLE IF NOT EXISTS conversations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      conversation_id TEXT UNIQUE NOT NULL,
      user_id TEXT NOT NULL,
      title TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(user_id)
    )
  `, (err) => {
    if (err) {
      console.error('conversationsテーブル作成エラー:', err.message);
    } else {
      console.log('✓ conversationsテーブルを作成しました。');
    }
  });

  // メッセージテーブル
  db.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      message_id TEXT UNIQUE NOT NULL,
      conversation_id TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('user', 'assistant', 'system')),
      content TEXT NOT NULL,
      tokens INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (conversation_id) REFERENCES conversations(conversation_id)
    )
  `, (err) => {
    if (err) {
      console.error('messagesテーブル作成エラー:', err.message);
    } else {
      console.log('✓ messagesテーブルを作成しました。');
    }
  });

  // 会話要約テーブル
  db.run(`
    CREATE TABLE IF NOT EXISTS conversation_summaries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      summary_id TEXT UNIQUE NOT NULL,
      conversation_id TEXT NOT NULL,
      summary_type TEXT NOT NULL CHECK(summary_type IN ('daily', 'weekly', 'monthly')),
      summary_content TEXT NOT NULL,
      key_topics TEXT,
      emotional_tone TEXT,
      important_events TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (conversation_id) REFERENCES conversations(conversation_id)
    )
  `, (err) => {
    if (err) {
      console.error('conversation_summariesテーブル作成エラー:', err.message);
    } else {
      console.log('✓ conversation_summariesテーブルを作成しました。');
    }
  });

  // システムプロンプトテーブル
  db.run(`
    CREATE TABLE IF NOT EXISTS system_prompts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      prompt_id TEXT UNIQUE NOT NULL,
      user_id TEXT NOT NULL,
      prompt_content TEXT NOT NULL,
      version INTEGER DEFAULT 1,
      is_active BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(user_id)
    )
  `, (err) => {
    if (err) {
      console.error('system_promptsテーブル作成エラー:', err.message);
    } else {
      console.log('✓ system_promptsテーブルを作成しました。');
    }
  });

  // インデックスの作成
  db.run('CREATE INDEX IF NOT EXISTS idx_messages_conversation_id ON messages(conversation_id)');
  db.run('CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at)');
  db.run('CREATE INDEX IF NOT EXISTS idx_conversations_user_id ON conversations(user_id)');
  db.run('CREATE INDEX IF NOT EXISTS idx_summaries_conversation_id ON conversation_summaries(conversation_id)');
};

// デフォルトユーザーの作成
const createDefaultUser = () => {
  const defaultUserId = 'default-user';
  db.run(`
    INSERT OR IGNORE INTO users (user_id, name, preferences, conversation_style)
    VALUES (?, ?, ?, ?)
  `, [
    defaultUserId,
    'デフォルトユーザー',
    JSON.stringify({
      language: 'ja',
      timezone: 'Asia/Tokyo'
    }),
    JSON.stringify({
      formality: 'casual',
      response_length: 'moderate'
    })
  ], (err) => {
    if (err) {
      console.error('デフォルトユーザー作成エラー:', err.message);
    } else {
      console.log('✓ デフォルトユーザーを作成しました。');
    }
  });
};

// 実行
db.serialize(() => {
  createTables();
  createDefaultUser();
});

// データベース接続を閉じる
db.close((err) => {
  if (err) {
    console.error('データベースクローズエラー:', err.message);
  } else {
    console.log('\nデータベースの初期化が完了しました。');
  }
});
