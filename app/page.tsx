import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4 text-center">
            English Study AI
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 text-center">
            あなた専用の英語学習ツール
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Link
              href="/study/default"
              className="block p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2 border-blue-200 dark:border-gray-700"
            >
              <div className="text-4xl mb-4">📚</div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                デフォルト学習
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                基本的な英語学習を始めましょう。単語学習や文法チェックができます。
              </p>
            </Link>

            <Link
              href="/customize"
              className="block p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2 border-green-200 dark:border-gray-700"
            >
              <div className="text-4xl mb-4">⚙️</div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                カスタマイズ設定
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                自分の学習スタイルに合わせて設定をカスタマイズできます。
              </p>
            </Link>

            <Link
              href="/tasks"
              className="block p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2 border-purple-200 dark:border-gray-700"
            >
              <div className="text-4xl mb-4">✅</div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                タスク管理
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                学習タスクを管理して、進捗を追跡しましょう。
              </p>
            </Link>

            <Link
              href="/study/custom"
              className="block p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2 border-orange-200 dark:border-gray-700"
            >
              <div className="text-4xl mb-4">🎯</div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                カスタム学習
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                設定した内容に基づいて学習を開始します。
              </p>
            </Link>

            <Link
              href="/study/exam"
              className="block p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2 border-pink-200 dark:border-gray-700"
            >
              <div className="text-4xl mb-4">📋</div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                資格試験モード
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                TOEIC、TOEFL、IELTSに対応した学習ができます。
              </p>
            </Link>

            <Link
              href="/progress"
              className="block p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2 border-cyan-200 dark:border-gray-700"
            >
              <div className="text-4xl mb-4">📊</div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                学習進捗
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                学習時間、単語数、進捗状況を確認できます。
              </p>
            </Link>

            <Link
              href="/study/reading"
              className="block p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2 border-indigo-200 dark:border-gray-700"
            >
              <div className="text-4xl mb-4">📖</div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                長文問題
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                長文と解説を同時に見ながら学習できます。
              </p>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}