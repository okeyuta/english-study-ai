"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type LearningContent = {
  vocabulary: boolean;
  grammar: boolean;
  listening: boolean;
  reading: boolean;
  speaking: boolean;
  writing: boolean;
};

type LearningSettings = {
  goal: string;
  dailyTarget: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  contents: LearningContent;
  topics: string[];
};

export default function CustomStudyPage() {
  const [settings, setSettings] = useState<LearningSettings | null>(null);
  const [currentContent, setCurrentContent] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // localStorageから設定を読み込む
    const saved = localStorage.getItem("learningSettings");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSettings(parsed);
        // 最初の有効な学習内容を選択
        const enabledContents = Object.entries(parsed.contents).find(
          ([, enabled]) => enabled
        );
        if (enabledContents) {
          setCurrentContent(enabledContents[0]);
        }
      } catch (e) {
        console.error("Failed to load settings:", e);
      }
    }
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-gray-600 dark:text-gray-400">読み込み中...</div>
      </div>
    );
  }

  if (!settings) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              設定がまだされていません
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              カスタマイズ設定ページで学習設定を行ってから、こちらに戻ってきてください。
            </p>
            <Link
              href="/customize"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              設定ページへ移動
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const enabledContents = Object.entries(settings.contents).filter(([, enabled]) => enabled);

  const getContentLabel = (key: string) => {
    const labels: Record<string, string> = {
      vocabulary: "単語",
      grammar: "文法",
      listening: "リスニング",
      reading: "リーディング",
      speaking: "スピーキング",
      writing: "ライティング",
    };
    return labels[key] || key;
  };

  const getDifficultyLabel = (difficulty: string) => {
    const labels: Record<string, string> = {
      beginner: "初級",
      intermediate: "中級",
      advanced: "上級",
    };
    return labels[difficulty] || difficulty;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <Link
            href="/"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← ホームに戻る
          </Link>
        </div>

        {/* 設定情報 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            あなたの学習設定
          </h2>
          {settings.goal && (
            <div className="mb-4">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">目標</p>
              <p className="text-gray-900 dark:text-white">{settings.goal}</p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500 dark:text-gray-400">難易度</p>
              <p className="text-gray-900 dark:text-white font-semibold">
                {getDifficultyLabel(settings.difficulty)}
              </p>
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400">1日の目標</p>
              <p className="text-gray-900 dark:text-white font-semibold">
                {settings.dailyTarget} 分
              </p>
            </div>
          </div>
          {settings.topics.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">トピック</p>
              <div className="flex flex-wrap gap-2">
                {settings.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 学習コンテンツ選択 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            学習コンテンツを選択
          </h2>

          {enabledContents.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                有効な学習コンテンツがありません。
              </p>
              <Link
                href="/customize"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                設定ページで学習コンテンツを選択してください
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {enabledContents.map(([key]) => (
                  <button
                    key={key}
                    onClick={() => setCurrentContent(key)}
                    className={`p-6 rounded-lg border-2 transition-all ${
                      currentContent === key
                        ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                        : "border-gray-300 dark:border-gray-600 hover:border-blue-400"
                    }`}
                  >
                    <div className="text-3xl mb-2">
                      {key === "vocabulary"
                        ? "📚"
                        : key === "grammar"
                        ? "📝"
                        : key === "listening"
                        ? "🎧"
                        : key === "reading"
                        ? "📖"
                        : key === "speaking"
                        ? "🎤"
                        : "✍️"}
                    </div>
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {getContentLabel(key)}
                    </div>
                  </button>
                ))}
              </div>

              {/* 選択されたコンテンツの学習画面 */}
              {currentContent && (
                <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                    {getContentLabel(currentContent)}を学習中
                  </h3>

                  <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-8 text-center min-h-[300px] flex flex-col justify-center">
                    {currentContent === "vocabulary" && (
                      <div>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                          あなたの設定に基づいた単語学習がここに表示されます
                        </p>
                        <p className="text-gray-500 dark:text-gray-500 text-sm">
                          難易度: {getDifficultyLabel(settings.difficulty)}
                        </p>
                      </div>
                    )}
                    {currentContent === "grammar" && (
                      <div>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                          あなたの設定に基づいた文法学習がここに表示されます
                        </p>
                        <p className="text-gray-500 dark:text-gray-500 text-sm">
                          難易度: {getDifficultyLabel(settings.difficulty)}
                        </p>
                      </div>
                    )}
                    {(currentContent === "listening" ||
                      currentContent === "reading" ||
                      currentContent === "speaking" ||
                      currentContent === "writing") && (
                      <div>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                          {getContentLabel(currentContent)}の学習コンテンツがここに表示されます
                        </p>
                        <p className="text-gray-500 dark:text-gray-500 text-sm">
                          この機能は今後拡張予定です
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}