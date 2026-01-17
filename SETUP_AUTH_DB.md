# 認証機能とTursoDBの設定ガイド

このドキュメントでは、NextAuth.jsを使った認証機能とTursoデータベースの設定方法を詳しく説明します。

## 📋 作業場所の説明

各手順には以下のアイコンで「どこで作業するか」を示しています：
- 🌐 **ブラウザ**: ウェブブラウザでの作業（Cursor以外）
- 💻 **ターミナル**: コマンドラインでの作業（Cursor以外）
- ✏️ **Cursor**: Cursorエディタでの作業（ファイルの作成・編集）

### 📌 作業場所の一覧

**認証機能の設定で必要な作業場所**:
- 🌐 **Google Cloud Console**: OAuth認証情報の取得（ブラウザ）
- 🌐 **Apple Developer Portal**: Apple認証情報の取得（ブラウザ、オプション）
- 💻 **ターミナル**: パッケージインストール、NEXTAUTH_SECRET生成
- ✏️ **Cursor**: `.env.local`作成、設定ファイル作成

**Tursoデータベースの設定で必要な作業場所**:
- 🌐 **Tursoウェブサイト**: アカウント作成、データベース作成、トークン取得（ブラウザ）
- 💻 **ターミナル**: Turso CLIインストール、マイグレーション実行（オプション）
- ✏️ **Cursor**: `.env.local`編集、データベースクライアント・スキーマ作成

---

## 🔐 認証機能（NextAuth.js）の追加方法

### ステップ1: 必要なパッケージのインストール 💻

**作業場所**: ターミナル（Cursorのターミナル機能を使用できます）

プロジェクトのルートディレクトリで以下のコマンドを実行します：

```bash
npm install next-auth@beta @auth/core
```

**注意**: `package.json`を確認すると、既に`next-auth`（v4.24.13）がインストールされています。
最新のbeta版を使う場合は上記コマンドを実行してください。既存のバージョンで問題ない場合はこのステップはスキップできます。

**確認方法**: 
```bash
npm list next-auth
```

### ステップ2: 環境変数の設定 ✏️

**作業場所**: Cursorエディタ

プロジェクトのルートディレクトリに`.env.local`ファイルを作成し、以下の環境変数を追加します：

**注意**: `.env.local`ファイルは既に存在する場合は編集してください。存在しない場合は新規作成します。

**NEXTAUTH_SECRETの生成方法**:
ターミナルで以下のコマンドを実行してランダムな秘密鍵を生成できます：
```bash
openssl rand -base64 32
```
生成された文字列を`NEXTAUTH_SECRET`の値として使用してください。

```env
# NextAuth.js設定
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=上記コマンドで生成した文字列をここに貼り付け

# Google認証
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Apple認証
APPLE_ID=your-apple-id
APPLE_SECRET=your-apple-secret
APPLE_TEAM_ID=your-apple-team-id
APPLE_KEY_ID=your-apple-key-id
APPLE_PRIVATE_KEY=your-apple-private-key
```

### ステップ3: Google OAuth認証情報の取得 🌐

**作業場所**: ブラウザ（Google Cloud Console）

これは**Cursor以外のブラウザで行う作業**です。以下の手順で進めてください：

1. **Google Cloud Consoleにアクセス**
   - ブラウザで [Google Cloud Console](https://console.cloud.google.com/) を開く
   - Googleアカウントでログイン（まだアカウントがない場合は作成が必要）

2. **プロジェクトの作成**
   - 画面上部のプロジェクト選択ドロップダウンをクリック
   - 「新しいプロジェクト」を選択
   - プロジェクト名を入力（例: `english-study-ai`）
   - 「作成」をクリック
   - 作成されたプロジェクトを選択

3. **OAuth同意画面の設定**
   - 左メニューから「APIとサービス」→「OAuth同意画面」を選択
   - ユーザータイプを選択（個人開発なら「外部」）
   - 「作成」をクリック
   - 以下の情報を入力：
     - **アプリ名**: `English Study AI`（任意）
     - **ユーザーサポートメール**: 自分のメールアドレス
     - **デベロッパーの連絡先情報**: 自分のメールアドレス
   - 「保存して次へ」をクリック
   - スコープは「保存して次へ」をクリック（デフォルトのままでOK）
   - テストユーザーの追加はスキップして「ダッシュボードに戻る」

4. **OAuth認証情報の作成**
   - 左メニューから「APIとサービス」→「認証情報」を選択
   - 「認証情報を作成」ボタンをクリック
   - 「OAuth 2.0 クライアント ID」を選択
   - 「アプリケーションの種類」を「ウェブアプリケーション」に設定
   - **名前**: `English Study AI Web Client`（任意）
   - **承認済みのリダイレクト URI**に以下を追加：
     - `http://localhost:3000/api/auth/callback/google`
     - （本番環境のURLが決まっている場合）`https://yourdomain.com/api/auth/callback/google`
   - 「作成」をクリック

5. **認証情報の取得**
   - 表示された**クライアントID**と**クライアントシークレット**をコピー
   - これらを`.env.local`ファイルの以下の箇所に貼り付け：
     - `GOOGLE_CLIENT_ID=コピーしたクライアントID`
     - `GOOGLE_CLIENT_SECRET=コピーしたクライアントシークレット`

**重要**: クライアントシークレットは一度しか表示されません。必ずコピーして安全に保管してください。

### ステップ4: Apple認証情報の取得（オプション）🌐

**作業場所**: ブラウザ（Apple Developer Portal）

これは**Cursor以外のブラウザで行う作業**です。Apple Developerアカウントが必要です（年額$99の有料アカウント）。

**注意**: Apple認証は必須ではありません。まずはGoogle認証のみで進めることをお勧めします。

1. **Apple Developer Portalにアクセス**
   - ブラウザで [Apple Developer Portal](https://developer.apple.com/) を開く
   - Apple Developerアカウントでログイン

2. **サービスIDの作成**
   - 「Certificates, Identifiers & Profiles」を選択
   - 「Identifiers」を選択
   - 左上の「+」ボタンをクリック
   - 「Services IDs」を選択して「Continue」
   - 説明とIdentifierを入力（例: `com.yourname.english-study-ai`）
   - 「Sign in with Apple」をチェックして「Continue」
   - 「Register」をクリック

3. **Sign in with Appleの設定**
   - 作成したサービスIDを選択
   - 「Sign in with Apple」の「Configure」をクリック
   - Primary App IDを選択（または新規作成）
   - Domains and Subdomains: `localhost`（開発環境用）
   - Return URLs: `http://localhost:3000/api/auth/callback/apple`
   - 「Save」をクリック

4. **キーの作成**
   - 「Keys」セクションに移動
   - 「+」ボタンをクリック
   - Key Nameを入力（例: `English Study AI Key`）
   - 「Sign in with Apple」をチェック
   - 「Configure」をクリック
   - Primary App IDを選択
   - 「Save」→「Continue」→「Register」
   - 表示されたキーIDをコピー（後で`.env.local`の`APPLE_KEY_ID`に設定）
   - ダウンロードした`.p8`ファイルの内容をコピー（後で`APPLE_PRIVATE_KEY`に設定）

5. **取得した情報を`.env.local`に設定**
   - `APPLE_ID`: サービスID
   - `APPLE_SECRET`: 生成されたクライアントシークレット
   - `APPLE_TEAM_ID`: チームID（Membershipセクションで確認）
   - `APPLE_KEY_ID`: 作成したキーのID
   - `APPLE_PRIVATE_KEY`: `.p8`ファイルの内容

### ステップ5: NextAuth.jsの設定ファイルを作成 ✏️

**作業場所**: Cursorエディタ

`app/api/auth/[...nextauth]/route.ts`ファイルを新規作成します。

**ファイル構造の作成**:
- プロジェクトルートから `app/api/auth/[...nextauth]/` ディレクトリを作成
- その中に `route.ts` ファイルを作成

以下のコードをコピーして貼り付けます：

```typescript
import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import AppleProvider from "next-auth/providers/apple";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    AppleProvider({
      clientId: process.env.APPLE_ID!,
      clientSecret: process.env.APPLE_SECRET!,
    }),
  ],
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  callbacks: {
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub!;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

### ステップ6: 認証セッションの使用

クライアントコンポーネントで認証状態を取得：

```typescript
"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export default function Component() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Loading...</p>;

  if (session) {
    return (
      <>
        <p>Signed in as {session.user?.email}</p>
        <button onClick={() => signOut()}>Sign out</button>
      </>
    );
  }

  return (
    <>
      <p>Not signed in</p>
      <button onClick={() => signIn("google")}>Sign in with Google</button>
      <button onClick={() => signIn("apple")}>Sign in with Apple</button>
    </>
  );
}
```

### ステップ7: レイアウトにセッションプロバイダーを追加 ✏️

**作業場所**: Cursorエディタ

`app/layout.tsx`ファイルを編集して、`SessionProvider`を追加します。

**注意**: 既存の`layout.tsx`があるため、以下のように修正します：

```typescript
import { SessionProvider } from "next-auth/react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
```

## 🗄️ Tursoデータベースの設定方法

### ステップ1: Tursoアカウントの作成 🌐

**作業場所**: ブラウザ（Tursoウェブサイト）

これは**Cursor以外のブラウザで行う作業**です。

1. **Tursoウェブサイトにアクセス**
   - ブラウザで [Turso](https://turso.tech/) を開く

2. **アカウント作成**
   - 「Sign Up」または「Get Started」をクリック
   - GitHubアカウントでサインアップ（推奨、簡単）
   - またはメールアドレスで登録
   - 必要に応じてメール確認を完了

### ステップ2: データベースの作成 🌐

**作業場所**: ブラウザ（Tursoダッシュボード）

1. **Tursoダッシュボードにログイン**
   - 作成したアカウントでログイン
   - ダッシュボード画面が表示されます

2. **データベースの作成**
   - 「Create Database」ボタンをクリック
   - **データベース名**を入力（例: `english-study-ai`）
   - **リージョン**を選択：
     - アジア太平洋地域を使う場合は「Tokyo」または「Seoul」を選択
     - 日本からアクセスする場合は「Tokyo」が最も高速
   - 「Create」をクリック
   - データベースが作成されると、データベース一覧に表示されます

### ステップ3: アクセストークンの取得 🌐

**作業場所**: ブラウザ（Tursoダッシュボード）

1. **Settings画面に移動**
   - Tursoダッシュボードの左メニューまたは右上から「Settings」をクリック
   - 「Tokens」タブを選択

2. **トークンの作成**
   - 「Create Token」ボタンをクリック
   - **トークン名**を入力（例: `dev-token`、`english-study-ai-token`）
   - 「Create」をクリック

3. **トークンの保存**
   - **重要**: 表示されたトークンは**一度しか表示されません**
   - 必ずすぐにコピーして安全な場所に保存してください
   - 後で`.env.local`ファイルの`TURSO_AUTH_TOKEN`に設定します

### ステップ4: データベースURLの取得 🌐

**作業場所**: ブラウザ（Tursoダッシュボード）またはターミナル

**方法1: ブラウザから取得（推奨）**
1. Tursoダッシュボードで作成したデータベースを選択
2. 「Connect」タブをクリック
3. 「libSQL URL」または「Database URL」をコピー
   - 通常は `libsql://your-database-name-xxxxx.turso.io` のような形式
4. 後で`.env.local`ファイルの`TURSO_DATABASE_URL`に設定します

**方法2: コマンドラインから取得（Turso CLIがインストールされている場合）**
```bash
turso db show english-study-ai --url
```
この方法を使うには、先にTurso CLIをインストールする必要があります（ステップ9参照）。

### ステップ5: 必要なパッケージのインストール 💻

**作業場所**: ターミナル

プロジェクトのルートディレクトリで以下のコマンドを実行します：

```bash
npm install @libsql/client
```

**確認**: `package.json`を確認すると、既に`@libsql/client`（v0.17.0）がインストールされています。
最新版が必要な場合のみ上記コマンドを実行してください。既存のバージョンで問題ない場合はこのステップはスキップできます。

### ステップ6: 環境変数の設定 ✏️

**作業場所**: Cursorエディタ

`.env.local`ファイルに以下を追加します：

**注意**: ステップ2で既に`.env.local`を作成している場合は、以下のTurso関連の環境変数を追加してください。

```env
# Turso Database
TURSO_DATABASE_URL=libsql://your-database-url
TURSO_AUTH_TOKEN=your-auth-token
```

### ステップ7: データベースクライアントの作成 ✏️

**作業場所**: Cursorエディタ

`lib/db.ts`ファイルを新規作成します。

**ファイル構造の作成**:
- プロジェクトルートに `lib/` ディレクトリを作成（まだない場合）
- その中に `db.ts` ファイルを作成

以下のコードをコピーして貼り付けます：

```typescript
import { createClient } from "@libsql/client";

if (!process.env.TURSO_DATABASE_URL) {
  throw new Error("TURSO_DATABASE_URL is not set");
}

if (!process.env.TURSO_AUTH_TOKEN) {
  throw new Error("TURSO_AUTH_TOKEN is not set");
}

export const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});
```

### ステップ8: スキーマの作成 ✏️

**作業場所**: Cursorエディタ

`lib/schema.sql`ファイルを新規作成します。

以下のSQLスキーマをコピーして貼り付けます：

```sql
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
```

### ステップ9: マイグレーションの実行 💻

**作業場所**: ターミナル

**方法1: Turso CLIを使用（推奨）**

まず、Turso CLIをインストールします（Macの場合）：
```bash
brew install tursodatabase/tap/turso
```

その他のOSのインストール方法は [Turso CLI ドキュメント](https://docs.turso.tech/cli) を参照してください。

次に、以下のコマンドでログインしてスキーマを適用します：

```bash
# Tursoにログイン（ブラウザが開いて認証が求められます）
turso auth login

# スキーマを適用
turso db shell english-study-ai < lib/schema.sql
```

**方法2: プログラムから実行（Turso CLIがインストールできない場合）**

以下のTypeScriptスクリプトを作成して実行します：

```bash
# Turso CLIのインストール（Macの場合）
brew install tursodatabase/tap/turso

# ログイン
turso auth login

# スキーマを適用
turso db shell english-study-ai < lib/schema.sql
```

または、プログラムから実行：

```typescript
// scripts/migrate.ts
import { db } from "../lib/db";
import fs from "fs";
import path from "path";

const schema = fs.readFileSync(
  path.join(process.cwd(), "lib/schema.sql"),
  "utf-8"
);

// スキーマを分割して実行（SQLiteは複数ステートメントを直接実行できないため）
const statements = schema
  .split(";")
  .map((s) => s.trim())
  .filter((s) => s.length > 0);

for (const statement of statements) {
  await db.execute(statement);
  console.log("Executed:", statement.substring(0, 50));
}

console.log("Migration completed!");
```

### ステップ10: データアクセス関数の実装例

`lib/users.ts`ファイルを作成：

```typescript
import { db } from "./db";

export async function getUserById(id: string) {
  const result = await db.execute({
    sql: "SELECT * FROM users WHERE id = ?",
    args: [id],
  });
  return result.rows[0];
}

export async function createUser(user: {
  id: string;
  email: string;
  name?: string;
  image?: string;
  provider: string;
}) {
  await db.execute({
    sql: "INSERT INTO users (id, email, name, image, provider) VALUES (?, ?, ?, ?, ?)",
    args: [user.id, user.email, user.name, user.image, user.provider],
  });
}

export async function getLearningSettings(userId: string) {
  const result = await db.execute({
    sql: "SELECT * FROM learning_settings WHERE user_id = ?",
    args: [userId],
  });
  return result.rows[0];
}

export async function updateLearningSettings(
  userId: string,
  settings: {
    goal?: string;
    dailyTarget?: number;
    difficulty?: string;
    contents?: string;
    topics?: string;
  }
) {
  // JSON文字列に変換
  const contents = settings.contents
    ? JSON.stringify(settings.contents)
    : undefined;
  const topics = settings.topics ? JSON.stringify(settings.topics) : undefined;

  await db.execute({
    sql: `INSERT INTO learning_settings (user_id, goal, daily_target, difficulty, contents, topics, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
          ON CONFLICT(user_id) DO UPDATE SET
            goal = COALESCE(?, goal),
            daily_target = COALESCE(?, daily_target),
            difficulty = COALESCE(?, difficulty),
            contents = COALESCE(?, contents),
            topics = COALESCE(?, topics),
            updated_at = CURRENT_TIMESTAMP`,
    args: [
      userId,
      settings.goal,
      settings.dailyTarget,
      settings.difficulty,
      contents,
      topics,
      settings.goal,
      settings.dailyTarget,
      settings.difficulty,
      contents,
      topics,
    ],
  });
}
```

## 🔄 localStorageからTursoへのマイグレーション

既存のlocalStorageデータをTursoに移行するスクリプト：

```typescript
// scripts/migrate-from-localstorage.ts
import { db } from "../lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "../app/api/auth/[...nextauth]/route";

export async function migrateUserData(userId: string) {
  // これはクライアントサイドで実行する必要があるため、
  // APIエンドポイントとして実装することを推奨
}
```

## 📝 注意事項

1. **環境変数の管理**: `.env.local`は`.gitignore`に追加してください
2. **セキュリティ**: 本番環境では必ずHTTPSを使用してください
3. **Tursoの制限**: 無料プランには制限があります（詳しくは[Tursoの料金ページ](https://turso.tech/pricing)を参照）
4. **データバックアップ**: 重要なデータは定期的にバックアップを取ってください

## 🔗 参考リンク

- [NextAuth.js ドキュメント](https://next-auth.js.org/)
- [Turso ドキュメント](https://docs.turso.tech/)
- [@libsql/client ドキュメント](https://docs.turso.tech/client-access/typescript-client)
