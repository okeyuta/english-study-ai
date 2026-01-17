"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// サンプル単語データ
const defaultWords = [
  { id: 1, english: "apple", japanese: "りんご", example: "I eat an apple every day." },
  { id: 2, english: "book", japanese: "本", example: "I read a book before bed." },
  { id: 3, english: "computer", japanese: "コンピューター", example: "I use a computer for work." },
  { id: 4, english: "delicious", japanese: "おいしい", example: "This cake is delicious." },
  { id: 5, english: "education", japanese: "教育", example: "Education is important for everyone." },
];

export default function DefaultStudyPage() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [studyMode, setStudyMode] = useState<"words" | "grammar">("words");

  const currentWord = defaultWords[currentWordIndex];

  const handleNext = () => {
    setShowAnswer(false);
    setCurrentWordIndex((prev) => (prev + 1) % defaultWords.length);
  };

  const handlePrevious = () => {
    setShowAnswer(false);
    setCurrentWordIndex((prev) => (prev - 1 + defaultWords.length) % defaultWords.length);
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

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-6">
          <div className="flex gap-4 mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">
            <button
              onClick={() => {
                setStudyMode("words");
                setShowAnswer(false);
                setCurrentWordIndex(0);
              }}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                studyMode === "words"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              単語学習
            </button>
            <button
              onClick={() => {
                setStudyMode("grammar");
                setShowAnswer(false);
              }}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                studyMode === "grammar"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              文法チェック
            </button>
          </div>

          {studyMode === "words" ? (
            <div className="text-center">
              <div className="mb-6">
                <span className="text-gray-500 dark:text-gray-400 text-sm">
                  {currentWordIndex + 1} / {defaultWords.length}
                </span>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-12 mb-8 min-h-[300px] flex flex-col justify-center">
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  {currentWord.english}
                </h2>
                {showAnswer && (
                  <div className="mt-6 space-y-4 animate-fade-in">
                    <p className="text-2xl text-blue-600 dark:text-blue-400 font-semibold">
                      {currentWord.japanese}
                    </p>
                    <p className="text-lg text-gray-600 dark:text-gray-300 italic">
                      "{currentWord.example}"
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      例文: {currentWord.example}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={handlePrevious}
                  className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
                >
                  前へ
                </button>
                <button
                  onClick={() => setShowAnswer(!showAnswer)}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  {showAnswer ? "答えを隠す" : "答えを見る"}
                </button>
                <button
                  onClick={handleNext}
                  className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
                >
                  次へ
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-12 mb-8 min-h-[300px] flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  文法チェック
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                  文法的に正しいかチェックしてみましょう
                </p>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-left mb-4">
                  <p className="text-xl text-gray-800 dark:text-gray-200 mb-4">
                    <strong>問題:</strong> 次の文の文法をチェックしてください。
                  </p>
                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-4 italic">
                    "I goes to school every day."
                  </p>
                  {showAnswer && (
                    <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <p className="text-red-600 dark:text-red-400 font-semibold mb-2">
                        誤り: "goes" → "go"
                      </p>
                      <p className="text-gray-700 dark:text-gray-300">
                        <strong>正解:</strong> "I go to school every day."
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        理由: 主語が "I" のため、動詞は "go"（原形）を使います。
                      </p>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setShowAnswer(!showAnswer)}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  {showAnswer ? "答えを隠す" : "答えを見る"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}