"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

type StudyRecord = {
  date: string;
  studyTime: number; // 分
  wordsLearned: number;
  grammarExercises: number;
  readingPassages: number;
  examType?: "toeic" | "toefl" | "ielts" | null;
};

const COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444"];

export default function ProgressPage() {
  const [records, setRecords] = useState<StudyRecord[]>([]);
  const [timeRange, setTimeRange] = useState<"week" | "month" | "all">("week");

  useEffect(() => {
    // localStorageから学習記録を読み込む
    const saved = localStorage.getItem("studyProgress");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setRecords(parsed);
      } catch (e) {
        console.error("Failed to load progress:", e);
      }
    } else {
      // サンプルデータを生成
      const sampleData: StudyRecord[] = [];
      const today = new Date();
      for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        sampleData.push({
          date: date.toISOString().split("T")[0],
          studyTime: Math.floor(Math.random() * 60) + 20,
          wordsLearned: Math.floor(Math.random() * 30) + 10,
          grammarExercises: Math.floor(Math.random() * 10) + 5,
          readingPassages: Math.floor(Math.random() * 3) + 1,
          examType: i % 3 === 0 ? "toeic" : i % 3 === 1 ? "toefl" : null,
        });
      }
      setRecords(sampleData);
      localStorage.setItem("studyProgress", JSON.stringify(sampleData));
    }
  }, []);

  const filteredRecords = records.filter((record) => {
    const recordDate = new Date(record.date);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - recordDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (timeRange === "week") return diffDays <= 7;
    if (timeRange === "month") return diffDays <= 30;
    return true;
  });

  const totalStudyTime = filteredRecords.reduce((sum, r) => sum + r.studyTime, 0);
  const totalWords = filteredRecords.reduce((sum, r) => sum + r.wordsLearned, 0);
  const totalGrammar = filteredRecords.reduce((sum, r) => sum + r.grammarExercises, 0);
  const totalReading = filteredRecords.reduce((sum, r) => sum + r.readingPassages, 0);

  const chartData = filteredRecords.map((r) => ({
    date: new Date(r.date).toLocaleDateString("ja-JP", { month: "short", day: "numeric" }),
    "学習時間(分)": r.studyTime,
    "学習単語数": r.wordsLearned,
  }));

  const examDistribution = filteredRecords.reduce((acc, r) => {
    const key = r.examType || "その他";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(examDistribution).map(([name, value]) => ({
    name: name === "toeic" ? "TOEIC" : name === "toefl" ? "TOEFL" : name === "ielts" ? "IELTS" : name,
    value,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-6">
          <Link
            href="/"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← ホームに戻る
          </Link>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          学習進捗
        </h1>

        {/* 統計カード */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {totalStudyTime}
            </div>
            <div className="text-gray-600 dark:text-gray-400">総学習時間（分）</div>
            <div className="text-sm text-gray-500 dark:text-gray-500 mt-1">
              {Math.floor(totalStudyTime / 60)}時間 {totalStudyTime % 60}分
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              {totalWords}
            </div>
            <div className="text-gray-600 dark:text-gray-400">学習単語数</div>
            <div className="text-sm text-gray-500 dark:text-gray-500 mt-1">
              平均 {Math.round(totalWords / filteredRecords.length || 0)}単語/日
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
              {totalGrammar}
            </div>
            <div className="text-gray-600 dark:text-gray-400">文法問題数</div>
            <div className="text-sm text-gray-500 dark:text-gray-500 mt-1">
              平均 {Math.round(totalGrammar / filteredRecords.length || 0)}問/日
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">
              {totalReading}
            </div>
            <div className="text-gray-600 dark:text-gray-400">長文読解数</div>
            <div className="text-sm text-gray-500 dark:text-gray-500 mt-1">
              合計 {totalReading} 文章
            </div>
          </div>
        </div>

        {/* 時間範囲フィルター */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setTimeRange("week")}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                timeRange === "week"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              1週間
            </button>
            <button
              onClick={() => setTimeRange("month")}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                timeRange === "month"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              1ヶ月
            </button>
            <button
              onClick={() => setTimeRange("all")}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                timeRange === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              すべて
            </button>
          </div>

          {/* 学習時間・単語数の推移グラフ */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              学習時間・単語数の推移
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="学習時間(分)"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="学習単語数"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* 試験タイプ別分布 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              試験タイプ別学習数
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 最近の学習記録 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            最近の学習記録
          </h2>
          <div className="space-y-3">
            {filteredRecords.slice(-7).reverse().map((record, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg"
              >
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {new Date(record.date).toLocaleDateString("ja-JP", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    学習時間: {record.studyTime}分 | 単語: {record.wordsLearned}個 | 文法:{" "}
                    {record.grammarExercises}問 | 長文: {record.readingPassages}文章
                    {record.examType && ` | ${record.examType.toUpperCase()}`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}