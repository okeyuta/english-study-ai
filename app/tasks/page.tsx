"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type TaskStatus = "todo" | "in_progress" | "completed";

type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
  dueDate?: string;
};

const statusLabels: Record<TaskStatus, string> = {
  todo: "未着手",
  in_progress: "進行中",
  completed: "完了",
};

const statusColors: Record<TaskStatus, string> = {
  todo: "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200",
  in_progress: "bg-yellow-200 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200",
  completed: "bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200",
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState({ title: "", description: "", dueDate: "" });
  const [filterStatus, setFilterStatus] = useState<TaskStatus | "all">("all");

  useEffect(() => {
    // localStorageからタスクを読み込む
    const saved = localStorage.getItem("tasks");
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load tasks:", e);
      }
    }
  }, []);

  const saveTasks = (updatedTasks: Task[]) => {
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const handleAddTask = () => {
    if (!newTask.title.trim()) return;

    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title,
      description: newTask.description,
      status: "todo",
      createdAt: new Date().toISOString(),
      dueDate: newTask.dueDate || undefined,
    };

    saveTasks([...tasks, task]);
    setNewTask({ title: "", description: "", dueDate: "" });
  };

  const handleUpdateStatus = (id: string, status: TaskStatus) => {
    saveTasks(tasks.map((task) => (task.id === id ? { ...task, status } : task)));
  };

  const handleDeleteTask = (id: string) => {
    if (confirm("このタスクを削除しますか？")) {
      saveTasks(tasks.filter((task) => task.id !== id));
    }
  };

  const filteredTasks =
    filterStatus === "all"
      ? tasks
      : tasks.filter((task) => task.status === filterStatus);

  const statusCounts = {
    todo: tasks.filter((t) => t.status === "todo").length,
    in_progress: tasks.filter((t) => t.status === "in_progress").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-6">
          <Link
            href="/"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← ホームに戻る
          </Link>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          タスク管理
        </h1>

        {/* 統計 */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <div className="text-3xl font-bold text-gray-800 dark:text-gray-200">
              {statusCounts.todo}
            </div>
            <div className="text-gray-600 dark:text-gray-400">未着手</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
              {statusCounts.in_progress}
            </div>
            <div className="text-gray-600 dark:text-gray-400">進行中</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">
              {statusCounts.completed}
            </div>
            <div className="text-gray-600 dark:text-gray-400">完了</div>
          </div>
        </div>

        {/* フィルター */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md mb-6">
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilterStatus("all")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              すべて ({tasks.length})
            </button>
            {(["todo", "in_progress", "completed"] as TaskStatus[]).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterStatus === status
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                }`}
              >
                {statusLabels[status]} ({statusCounts[status]})
              </button>
            ))}
          </div>
        </div>

        {/* タスク追加フォーム */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            新しいタスクを追加
          </h2>
          <div className="space-y-4">
            <input
              type="text"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              placeholder="タスク名"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <textarea
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              placeholder="説明（任意）"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="date"
              value={newTask.dueDate}
              onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleAddTask}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              タスクを追加
            </button>
          </div>
        </div>

        {/* タスクリスト */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg p-12 text-center shadow-md">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                タスクがありません
              </p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {task.title}
                    </h3>
                    {task.description && (
                      <p className="text-gray-600 dark:text-gray-400 mb-2">
                        {task.description}
                      </p>
                    )}
                    <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400">
                      <span>
                        作成日: {new Date(task.createdAt).toLocaleDateString("ja-JP")}
                      </span>
                      {task.dueDate && (
                        <span>
                          期限: {new Date(task.dueDate).toLocaleDateString("ja-JP")}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="ml-4 text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200"
                  >
                    削除
                  </button>
                </div>
                <div className="flex gap-2">
                  {(["todo", "in_progress", "completed"] as TaskStatus[]).map((status) => (
                    <button
                      key={status}
                      onClick={() => handleUpdateStatus(task.id, status)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        task.status === status
                          ? statusColors[status]
                          : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
                      }`}
                    >
                      {statusLabels[status]}
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}