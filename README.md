This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

このプロジェクトをVercelにデプロイする手順です。

### 前提条件

- Vercelアカウント（[vercel.com](https://vercel.com)で無料アカウント作成可能）
- GitHubリポジトリ（推奨）またはローカルからのデプロイ

### デプロイ方法

#### 方法1: GitHub経由でのデプロイ（推奨）

1. **GitHubリポジトリにプッシュ**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Vercelでプロジェクトをインポート**
   - [Vercel Dashboard](https://vercel.com/dashboard)にアクセス
   - 「Add New...」→「Project」を選択
   - GitHubリポジトリを選択してインポート

3. **環境変数の設定**
   Vercelのプロジェクト設定画面で、以下の環境変数を追加：
   
   | 環境変数名 | 説明 | 例 |
   |-----------|------|-----|
   | `TURSO_DATABASE_URL` | TursoデータベースのURL | `libsql://your-database.turso.io` |
   | `TURSO_AUTH_TOKEN` | Turso認証トークン | `eyJhbGc...` |
   | `GOOGLE_CLIENT_ID` | Google OAuth Client ID | `xxxxx.apps.googleusercontent.com` |
   | `GOOGLE_CLIENT_SECRET` | Google OAuth Client Secret | `GOCSPX-xxxxx` |
   | `NEXTAUTH_SECRET` | NextAuthの秘密鍵 | `openssl rand -base64 32`で生成 |
   | `NEXTAUTH_URL` | アプリのURL（自動設定される場合あり） | `https://your-app.vercel.app` |

   **注意**: `NEXTAUTH_URL`は最初のデプロイ後、実際のURLが決まってから設定することもできます。

4. **デプロイの実行**
   - 設定完了後、「Deploy」ボタンをクリック
   - ビルドが完了するまで待機（通常1-3分）

#### 方法2: Vercel CLIを使用したデプロイ

1. **Vercel CLIのインストール**
   ```bash
   npm i -g vercel
   ```

2. **ログイン**
   ```bash
   vercel login
   ```

3. **デプロイ**
   ```bash
   vercel
   ```
   
   初回デプロイ時は対話形式で設定を行います。

4. **環境変数の設定**
   ```bash
   vercel env add TURSO_DATABASE_URL
   vercel env add TURSO_AUTH_TOKEN
   vercel env add GOOGLE_CLIENT_ID
   vercel env add GOOGLE_CLIENT_SECRET
   vercel env add NEXTAUTH_SECRET
   vercel env add NEXTAUTH_URL
   ```

5. **本番環境へのデプロイ**
   ```bash
   vercel --prod
   ```

### デプロイ後の設定

#### Google OAuth設定の更新

本番環境のURLをGoogle OAuthの許可されたリダイレクトURIに追加する必要があります：

1. [Google Cloud Console](https://console.cloud.google.com/)にアクセス
2. 該当プロジェクトを選択
3. 「APIとサービス」→「認証情報」を開く
4. OAuth 2.0クライアントIDを編集
5. 「承認済みのリダイレクトURI」に以下を追加：
   ```
   https://your-app.vercel.app/api/auth/callback/google
   ```
6. 保存

### トラブルシューティング

- **ビルドエラー**: 環境変数が正しく設定されているか確認してください
- **認証エラー**: `NEXTAUTH_URL`が本番環境のURLと一致しているか確認してください
- **データベース接続エラー**: TursoデータベースのURLとトークンが正しいか確認してください

### 参考リンク

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Documentation](https://nextjs.org/docs/app/building-your-application/deploying)
