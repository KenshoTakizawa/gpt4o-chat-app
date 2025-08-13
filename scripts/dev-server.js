#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 開発サーバーを起動しています...\n');

// 環境変数の確認
if (!process.env.OPENAI_API_KEY && !require('fs').existsSync(path.join(__dirname, '..', '.env'))) {
  console.warn('⚠️  警告: OpenAI APIキーが設定されていません。');
  console.warn('   .env.exampleを.envにコピーして、OPENAI_API_KEYを設定してください。\n');
}

// フロントエンドとバックエンドのディレクトリ確認
const frontendDir = path.join(__dirname, '..', 'frontend');
const backendDir = path.join(__dirname, '..', 'backend');

if (!require('fs').existsSync(frontendDir)) {
  console.log('📁 フロントエンドディレクトリが見つかりません。Phase 2で作成します。');
}

if (!require('fs').existsSync(backendDir)) {
  console.log('📁 バックエンドディレクトリが見つかりません。Phase 3で作成します。');
}

console.log('\n✅ Phase 1-2: ローカル開発環境構築が完了しました！');
console.log('\n次のステップ:');
console.log('1. .env.exampleを.envにコピーして、必要な環境変数を設定');
console.log('2. Phase 2: フロントエンド基礎の実装');
console.log('3. Phase 3: バックエンド基礎の実装');
console.log('\n開発を続ける場合は、Phase 2に進んでください。');
