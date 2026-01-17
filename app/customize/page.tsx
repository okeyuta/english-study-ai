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
  dailyTarget: number; // 1日の目標学習時間（分）
  difficulty: "beginner" | "intermediate" | "advanced";
  contents: LearningContent;
  topics: string[];
};

const defaultSettings: LearningSettings = {
  goal: "",
  dailyTarget: 30,
  difficulty: "intermediate",
  contents: {
    vocabulary: true,
    grammar: true,
    listening: false,
    reading: false,
    speaking: false,
    writing: false,
  },
  topics: [],
};

export default function CustomizePage() {
  const [settings, setSettings] = useState<LearningSettings>(defaultSettings);
  const [newTopic, setNewTopic] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    // localStorageから設定を読み込む
    const saved = localStorage.getItem("learningSettings");
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load settings:", e);
      }
    }
  }, []);

  const handleContentChange = (key: keyof LearningContent) => {
    setSettings({
      ...settings,
      contents: {
        ...settings.contents,
        [key]: !settings.contents[key],
      },
    });
  };

  const handleAddTopic = () => {
    if (newTopic.trim() && !settings.topics.includes(newTopic.trim())) {
      setSettings({
        ...settings,
        topics: [...settings.topics, newTopic.trim()],
      });
      setNewTopic("");
    }
  };

  const handleRemoveTopic = (topic: string) => {
    setSettings({
      ...settings,
      topics: settings.topics.filter((t) => t !== topic),
    });
  };

  const handleSave = () => {
    localStorage.setItem("learningSettings", JSON.stringify(settings));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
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

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            カスタマイズ設定
          </h1>

          <div className="space-y-8">
            {/* 学習目標 */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3">
                学習目標
              </label>
              <textarea
                value={settings.goal}
                onChange={(e) => setSettings({ ...settings, goal: e.target.value })}
                placeholder="例: ビジネス英語をマスターしたい、TOEICで800点を取りたいなど..."
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
              />
            </div>

            {/* 1日の目標学習時間 */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3">
                1日の目標学習時間: {settings.dailyTarget} 分
              </label>
              <input
                type="range"
                min="10"
                max="120"
                step="10"
                value={settings.dailyTarget}
                onChange={(e) =>
                  setSettings({ ...settings, dailyTarget: parseInt(e.target.value) })
                }
                className="w-full"
              />
            </div>

            {/* 難易度 */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3">
                難易度
              </label>
              <div className="flex gap-4">
                {(["beginner", "intermediate", "advanced"] as const).map((level) => (
                  <button
                    key={level}
                    onClick={() => setSettings({ ...settings, difficulty: level })}
                    className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                      settings.difficulty === level
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                    }`}
                  >
                    {level === "beginner"
                      ? "初級"
                      : level === "intermediate"
                      ? "中級"
                      : "上級"}
                  </button>
                ))}
              </div>
            </div>

            {/* 学習内容 */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3">
                学習したい内容
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(settings.contents).map(([key, value]) => (
                  <label
                    key={key}
                    className="flex items-center p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={() => handleContentChange(key as keyof LearningContent)}
                      className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="ml-3 text-gray-900 dark:text-white">
                      {key === "vocabulary"
                        ? "単語"
                        : key === "grammar"
                        ? "文法"
                        : key === "listening"
                        ? "リスニング"
                        : key === "reading"
                        ? "リーディング"
                        : key === "speaking"
                        ? "スピーキング"
                        : "ライティング"}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* 学習トピック */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3">
                学習したいトピック
              </label>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleAddTopic()}
                  placeholder="例: ビジネス、旅行、日常会話..."
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handleAddTopic}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  追加
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {settings.topics.map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full"
                  >
                    {topic}
                    <button
                      onClick={() => handleRemoveTopic(topic)}
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* 保存ボタン */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={handleSave}
                className="w-full px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold text-lg"
              >
                {isSaved ? "✓ 保存しました！" : "設定を保存"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}