"use client";

import { useState } from "react";
import Link from "next/link";

type ExamType = "toeic" | "toefl" | "ielts" | null;

const examInfo = {
  toeic: {
    name: "TOEIC",
    description: "Test of English for International Communication",
    color: "blue",
  },
  toefl: {
    name: "TOEFL",
    description: "Test of English as a Foreign Language",
    color: "green",
  },
  ielts: {
    name: "IELTS",
    description: "International English Language Testing System",
    color: "purple",
  },
};

export default function ExamPage() {
  const [selectedExam, setSelectedExam] = useState<ExamType>(null);
  const [studyMode, setStudyMode] = useState<"vocabulary" | "grammar" | "reading" | null>(null);

  if (!selectedExam) {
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              資格試験モードを選択
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              受験予定の資格試験を選択してください
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              {Object.entries(examInfo).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => setSelectedExam(key as ExamType)}
                  className={`p-8 rounded-xl border-2 border-${info.color}-200 dark:border-${info.color}-800 hover:border-${info.color}-400 dark:hover:border-${info.color}-600 transition-all hover:shadow-lg bg-white dark:bg-gray-800`}
                >
                  <div className={`text-5xl mb-4 text-${info.color}-600 dark:text-${info.color}-400`}>
                    {key === "toeic" ? "📘" : key === "toefl" ? "📗" : "📕"}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {info.name}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {info.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!studyMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-6">
            <button
              onClick={() => setSelectedExam(null)}
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              ← 試験選択に戻る
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {examInfo[selectedExam].name} - 学習モード
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              {examInfo[selectedExam].description}
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <button
                onClick={() => setStudyMode("vocabulary")}
                className="p-6 rounded-lg border-2 border-blue-200 dark:border-blue-800 hover:border-blue-400 transition-all hover:shadow-lg bg-white dark:bg-gray-800 text-center"
              >
                <div className="text-4xl mb-3">📚</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  単語学習
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {examInfo[selectedExam].name}頻出単語を学習
                </p>
              </button>

              <button
                onClick={() => setStudyMode("grammar")}
                className="p-6 rounded-lg border-2 border-green-200 dark:border-green-800 hover:border-green-400 transition-all hover:shadow-lg bg-white dark:bg-gray-800 text-center"
              >
                <div className="text-4xl mb-3">📝</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  文法学習
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {examInfo[selectedExam].name}頻出文法を学習
                </p>
              </button>

              <button
                onClick={() => setStudyMode("reading")}
                className="p-6 rounded-lg border-2 border-purple-200 dark:border-purple-800 hover:border-purple-400 transition-all hover:shadow-lg bg-white dark:bg-gray-800 text-center"
              >
                <div className="text-4xl mb-3">📖</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  長文問題
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  長文読解問題を解く
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (studyMode === "reading") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="mb-6">
            <button
              onClick={() => setStudyMode(null)}
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              ← 学習モード選択に戻る
            </button>
          </div>
          <Link href={`/study/reading?exam=${selectedExam}`} className="block">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                長文問題画面に移動
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                長文と解説を同時に見ながら学習できます
              </p>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  // 単語・文法学習モードのプレースホルダー
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <button
            onClick={() => setStudyMode(null)}
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← 学習モード選択に戻る
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {studyMode === "vocabulary" ? "単語学習" : "文法学習"} - {examInfo[selectedExam].name}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {examInfo[selectedExam].name}向けの{studyMode === "vocabulary" ? "単語" : "文法"}学習コンテンツは準備中です。
          </p>
        </div>
      </div>
    </div>
  );
}