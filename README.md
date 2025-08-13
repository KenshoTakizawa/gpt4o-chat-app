# GPT-4o Chat Application

ChatGPTライクなUIでGPT-4oと継続的に会話できるAIチャットアプリケーションです。

## 🚀 機能

- ChatGPTと同様のUI/UX
- OpenAI API経由でGPT-4oを利用
- 会話履歴の永続化と記憶機能
- 定期的な会話要約とシステムプロンプト更新
- ユーザー情報・好み・特徴を記憶
- 会話のエクスポート機能

## 📋 必要な環境

- Node.js 18.0.0以上
- npm 9.0.0以上
- OpenAI APIキー

## 🛠️ セットアップ

### 1. リポジトリのクローン

```bash
git clone <repository-url>
cd gpt4o-chat-app
```

### 2. 環境変数の設定

```bash
cp .env.example .env
```

`.env`ファイルを編集し、必要な環境変数を設定してください：
- `OPENAI_API_KEY`: OpenAI APIキー

### 3. 依存関係のインストール

```bash
npm install
```

### 4. 開発サーバーの起動

```bash
npm run dev
```

フロントエンド: http://localhost:3000
バックエンド: http://localhost:3001

## 📁 プロジェクト構造

```
gpt4o-chat-app/
├── frontend/                 # React フロントエンド
├── backend/                  # Express バックエンド / Lambda関数
├── infrastructure/           # Terraform設定
│   ├── environments/         # 環境別設定
│   ├── modules/             # 再利用可能なモジュール
│   └── shared/              # 共通リソース
├── docs/                    # ドキュメント
├── scripts/                 # デプロイ・運用スクリプト
└── docker/                  # ローカル開発用Docker設定
```

## 🏗️ アーキテクチャ

### ローカル開発環境
- フロントエンド: React + TypeScript
- バックエンド: Express.js + TypeScript
- データベース: SQLite

### 本番環境（AWS）
- フロントエンド: CloudFront + S3 (または Vercel)
- バックエンド: API Gateway + Lambda
- データベース: DynamoDB
- ファイルストレージ: S3
- インフラ管理: Terraform

## 📝 開発ガイド

### フロントエンド開発

```bash
cd frontend
npm run dev
```

### バックエンド開発

```bash
cd backend
npm run dev
```

### テストの実行

```bash
npm run test
```

### リントの実行

```bash
npm run lint
```

## 🚀 デプロイ

### ステージング環境

```bash
cd infrastructure
terraform workspace select staging
terraform apply
```

### 本番環境

```bash
cd infrastructure
terraform workspace select production
terraform apply
```

## 📊 監視とログ

- CloudWatch Logsでアプリケーションログを確認
- CloudWatch Metricsでパフォーマンスメトリクスを監視
- X-Rayで分散トレーシング

## 🔒 セキュリティ

- APIキーはAWS Secrets Managerで管理
- HTTPSによる通信の暗号化
- IAMロールによる最小権限の原則
- レート制限によるAPI保護

## 📄 ライセンス

[ライセンスタイプを記載]

## 🤝 コントリビューション

[コントリビューションガイドラインを記載]
