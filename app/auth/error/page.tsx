"use client";

import Link from "next/link";

type ErrorType = {
  error?: string;
};

export default function AuthErrorPage() {
  const errorMessages: Record<string, string> = {
    Configuration: "認証の設定に問題があります。管理者にお問い合わせください。",
    AccessDenied: "アクセスが拒否されました。",
    Verification: "認証トークンの検証に失敗しました。",
    Default: "認証中にエラーが発生しました。もう一度お試しください。",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            認証エラー
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            認証中に問題が発生しました。
          </p>
          <div className="space-y-4">
            <Link
              href="/auth/signin"
              className="block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              ログインページに戻る
            </Link>
            <Link
              href="/"
              className="block px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
            >
              ホームに戻る
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
