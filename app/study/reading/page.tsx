"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type InfoType = "meaning" | "explanation" | "vocabulary" | "grammar" | "translation" | "notes";

type InfoPanel = {
  id: string;
  type: InfoType;
  content: string;
  enabled: boolean;
  order: number;
};

const infoTypeLabels: Record<InfoType, string> = {
  meaning: "意味・単語訳",
  explanation: "解説",
  vocabulary: "重要単語",
  grammar: "文法ポイント",
  translation: "全文訳",
  notes: "メモ",
};

type SourceReference = {
  url: string;
  title: string;
};

export default function ReadingPage() {
  const [exam, setExam] = useState<string | null>(null);
  const [passage, setPassage] = useState("");
  const [sourceReference, setSourceReference] = useState<SourceReference>({
    url: "",
    title: "",
  });
  const [panels, setPanels] = useState<InfoPanel[]>([
    { id: "1", type: "meaning", content: "", enabled: true, order: 1 },
    { id: "2", type: "explanation", content: "", enabled: true, order: 2 },
    { id: "3", type: "vocabulary", content: "", enabled: false, order: 3 },
    { id: "4", type: "grammar", content: "", enabled: false, order: 4 },
    { id: "5", type: "translation", content: "", enabled: false, order: 5 },
    { id: "6", type: "notes", content: "", enabled: false, order: 6 },
  ]);
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const [leftViewMode, setLeftViewMode] = useState<"passage" | "external">("passage");
  const [externalContent, setExternalContent] = useState<string>("");
  const [isLoadingExternal, setIsLoadingExternal] = useState(false);
  const [externalError, setExternalError] = useState<string | null>(null);

  useEffect(() => {
    // URLパラメータから試験タイプを取得
    const params = new URLSearchParams(window.location.search);
    const examParam = params.get("exam");
    if (examParam) {
      setExam(examParam);
    }

    // localStorageからデータを読み込む
    const savedPassage = localStorage.getItem("readingPassage");
    const savedPanels = localStorage.getItem("readingPanels");
    const savedSource = localStorage.getItem("readingSourceReference");
    if (savedPassage) setPassage(savedPassage);
    if (savedPanels) {
      try {
        setPanels(JSON.parse(savedPanels));
      } catch (e) {
        console.error("Failed to load panels:", e);
      }
    }
    if (savedSource) {
      try {
        setSourceReference(JSON.parse(savedSource));
      } catch (e) {
        console.error("Failed to load source reference:", e);
      }
    }

    // サンプル長文を設定
    if (!savedPassage && !passage) {
      const samplePassage = `Climate change is one of the most pressing challenges facing humanity today. The scientific consensus is clear: human activities, particularly the burning of fossil fuels, have significantly contributed to the increase in global temperatures. Rising sea levels, extreme weather events, and loss of biodiversity are just some of the consequences we are witnessing.

Governments and organizations worldwide are taking action to address this crisis. Renewable energy sources such as solar and wind power are becoming increasingly cost-effective alternatives to traditional fossil fuels. International agreements like the Paris Agreement aim to limit global warming to well below 2 degrees Celsius above pre-industrial levels.

However, individual actions also matter. Simple changes in daily life, such as reducing energy consumption, using public transportation, and supporting sustainable products, can collectively make a significant impact. Education and awareness are crucial in fostering a culture of environmental responsibility.`;
      setPassage(samplePassage);
    }
  }, []);

  useEffect(() => {
    // パッセージとパネル設定を保存
    if (passage) localStorage.setItem("readingPassage", passage);
    localStorage.setItem("readingPanels", JSON.stringify(panels));
    if (sourceReference.url || sourceReference.title) {
      localStorage.setItem("readingSourceReference", JSON.stringify(sourceReference));
    }
  }, [passage, panels, sourceReference]);

  // 外部サイトのコンテンツを取得
  const fetchExternalContent = async (url: string) => {
    if (!url || !url.startsWith("http")) return;

    setIsLoadingExternal(true);
    setExternalError(null);
    setExternalContent("");

    try {
      const response = await fetch("/api/fetch-external-content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch external content");
      }

      if (data.success) {
        setExternalContent(data.content);
        if (data.title) {
          setSourceReference((prev) => ({
            ...prev,
            url: data.url,
            title: data.title,
          }));
        }
      }
    } catch (error: any) {
      console.error("Error fetching external content:", error);
      setExternalError(error.message || "外部サイトの取得に失敗しました");
    } finally {
      setIsLoadingExternal(false);
    }
  };

  // URLからタイトルを自動取得（簡易版）
  const fetchPageTitle = async (url: string) => {
    if (!url || !url.startsWith("http")) return;

    try {
      const urlObj = new URL(url);
      const domain = urlObj.hostname.replace("www.", "");
      if (!sourceReference.title) {
        setSourceReference((prev) => ({ ...prev, title: domain }));
      }
    } catch (e) {
      console.error("Failed to parse URL:", e);
    }
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setPanels((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        const newItems = arrayMove(items, oldIndex, newIndex);
        // 順序を更新
        return newItems.map((item, index) => ({ ...item, order: index + 1 }));
      });
    }
  };

  const togglePanel = (id: string) => {
    setPanels((items) =>
      items.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item))
    );
  };

  const updatePanelContent = (id: string, content: string) => {
    setPanels((items) => items.map((item) => (item.id === id ? { ...item, content } : item)));
  };

  const enabledPanels = panels.filter((p) => p.enabled).sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href={exam ? `/study/exam` : "/"}
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← {exam ? "試験選択に戻る" : "ホームに戻る"}
          </Link>
          {exam && (
            <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium">
              {exam.toUpperCase()}
            </span>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
          {/* 左側: 長文表示 / 外部サイト表示 */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col">
            {/* タブ切り替え */}
            <div className="flex gap-2 mb-4 border-b border-gray-200 dark:border-gray-700 pb-4">
              <button
                onClick={() => setLeftViewMode("passage")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  leftViewMode === "passage"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                }`}
              >
                📝 長文入力
              </button>
              <button
                onClick={() => setLeftViewMode("external")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  leftViewMode === "external"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                }`}
              >
                🌐 外部サイト表示
              </button>
            </div>

            {leftViewMode === "passage" ? (
              <>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  長文
                </h2>

                {/* 外部サイト参照 */}
            <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <span>🔗</span>
                外部サイト参照元
              </h3>
              <div className="space-y-2">
                <input
                  type="url"
                  value={sourceReference.url}
                  onChange={(e) => {
                    const url = e.target.value;
                    setSourceReference((prev) => ({ ...prev, url }));
                    if (url) fetchPageTitle(url);
                  }}
                  placeholder="引用元のURLを入力（例: https://example.com/article）"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <input
                  type="text"
                  value={sourceReference.title}
                  onChange={(e) =>
                    setSourceReference((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="引用元のタイトル（任意、自動入力されます）"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                {sourceReference.url && (
                  <div className="flex items-center gap-2 pt-2">
                    <a
                      href={sourceReference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-blue-400 hover:underline text-sm flex items-center gap-1"
                    >
                      <span>📎</span>
                      元のサイトを開く
                    </a>
                    <button
                      onClick={() => setSourceReference({ url: "", title: "" })}
                      className="text-red-600 dark:text-red-400 hover:underline text-sm"
                    >
                      クリア
                    </button>
                  </div>
                )}
              </div>
            </div>

            <textarea
              value={passage}
              onChange={(e) => setPassage(e.target.value)}
              placeholder="長文を入力するか、外部から貼り付けてください..."
              className="flex-1 w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm leading-relaxed"
            />
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => {
                  const sample = `Artificial intelligence (AI) has revolutionized numerous industries, from healthcare to finance. Machine learning algorithms can now diagnose diseases with remarkable accuracy, analyze financial markets in real-time, and even create art and music. 

However, the rapid advancement of AI also raises important ethical questions. Concerns about job displacement, privacy, and algorithmic bias are at the forefront of public discourse. As we integrate AI more deeply into society, it is crucial to develop frameworks that ensure these technologies benefit all of humanity while minimizing potential harms.

The future of AI depends not only on technological innovation but also on thoughtful regulation and ethical consideration. Collaboration between technologists, policymakers, and ethicists will be essential in shaping a future where AI serves the common good.`;
                  setPassage(sample);
                }}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm"
              >
                サンプル長文を生成
              </button>
              <button
                onClick={() => setPassage("")}
                className="px-4 py-2 bg-red-200 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-lg hover:bg-red-300 dark:hover:bg-red-800 transition-colors text-sm"
              >
                クリア
              </button>
            </div>

            {/* 参照元の表示（URLが入力されている場合） */}
            {sourceReference.url && (
              <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-blue-600 dark:text-blue-400">🔗</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        引用元
                      </span>
                    </div>
                    {sourceReference.title && (
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-1">
                        {sourceReference.title}
                      </p>
                    )}
                    <a
                      href={sourceReference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 dark:text-blue-400 hover:underline break-all"
                    >
                      {sourceReference.url}
                    </a>
                  </div>
                  <a
                    href={sourceReference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs whitespace-nowrap"
                  >
                    開く →
                  </a>
                </div>
              </div>
            )}
          </>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  外部サイト表示
                </h2>

                {/* 外部サイトURL入力 */}
                <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <span>🔗</span>
                    表示するサイトのURLを入力
                  </h3>
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={sourceReference.url}
                        onChange={(e) => {
                          const url = e.target.value;
                          setSourceReference((prev) => ({ ...prev, url }));
                        }}
                        onKeyPress={(e) => {
                          if (e.key === "Enter" && sourceReference.url) {
                            fetchExternalContent(sourceReference.url);
                          }
                        }}
                        placeholder="表示したいサイトのURLを入力（例: https://www.bbc.com/news/...）"
                        className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                      <button
                        onClick={() => {
                          if (sourceReference.url) {
                            fetchExternalContent(sourceReference.url);
                          }
                        }}
                        disabled={isLoadingExternal || !sourceReference.url}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-sm whitespace-nowrap"
                      >
                        {isLoadingExternal ? "取得中..." : "読み込む"}
                      </button>
                    </div>
                    {sourceReference.title && (
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        タイトル: {sourceReference.title}
                      </p>
                    )}
                    {externalError && (
                      <p className="text-xs text-red-600 dark:text-red-400">
                        ⚠️ {externalError}
                      </p>
                    )}
                  </div>
                </div>

                {/* 外部サイト表示エリア */}
                {isLoadingExternal ? (
                  <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900">
                    <div className="text-center p-8">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                      <p className="text-gray-600 dark:text-gray-400">
                        外部サイトの内容を取得中...
                      </p>
                    </div>
                  </div>
                ) : externalContent ? (
                  <div className="flex-1 flex flex-col border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
                    <div className="bg-gray-100 dark:bg-gray-700 px-4 py-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          {sourceReference.title || "外部サイト"}
                        </span>
                        <a
                          href={sourceReference.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          ↗ 元のサイトを開く
                        </a>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setPassage(externalContent);
                            setLeftViewMode("passage");
                          }}
                          className="text-xs px-2 py-1 bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200 rounded hover:bg-green-300 dark:hover:bg-green-800 transition-colors"
                        >
                          長文にコピー
                        </button>
                        <button
                          onClick={() => {
                            setExternalContent("");
                            setSourceReference({ url: "", title: "" });
                          }}
                          className="text-xs px-2 py-1 bg-red-200 dark:bg-red-900 text-red-800 dark:text-red-200 rounded hover:bg-red-300 dark:hover:bg-red-800 transition-colors"
                        >
                          閉じる
                        </button>
                      </div>
                    </div>
                    <div className="flex-1 overflow-y-auto px-6 py-4 bg-white dark:bg-gray-800">
                      <div className="prose prose-sm max-w-none dark:prose-invert">
                        <div className="whitespace-pre-wrap text-gray-900 dark:text-gray-100 leading-relaxed">
                          {externalContent}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900">
                    <div className="text-center p-8">
                      <div className="text-5xl mb-4">🌐</div>
                      <p className="text-gray-600 dark:text-gray-400 mb-2">
                        外部サイトのURLを入力して「読み込む」ボタンをクリック
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
                        ニュース記事、ブログ、英語学習サイトなど、学習に役立つサイトの内容を取得できます
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        取得した内容は、右側のパネルで学習しながらメモを取ることができます
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* 右側: カスタマイズ可能な情報パネル */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              情報パネル（ドラッグ&ドロップで順序変更可能）
            </h2>

            {/* パネル設定 */}
            <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                表示するパネルを選択:
              </p>
              <div className="flex flex-wrap gap-2">
                {panels.map((panel) => (
                  <label
                    key={panel.id}
                    className="flex items-center px-3 py-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <input
                      type="checkbox"
                      checked={panel.enabled}
                      onChange={() => togglePanel(panel.id)}
                      className="mr-2"
                    />
                    <span className="text-xs text-gray-700 dark:text-gray-300">
                      {infoTypeLabels[panel.type]}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* ドラッグ&ドロップ可能なパネルリスト */}
            <div className="flex-1 overflow-y-auto space-y-4">
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext items={enabledPanels.map((p) => p.id)} strategy={verticalListSortingStrategy}>
                  {enabledPanels.map((panel) => (
                    <SortablePanel
                      key={panel.id}
                      panel={panel}
                      isActive={activePanel === panel.id}
                      onActivate={() => setActivePanel(panel.id === activePanel ? null : panel.id)}
                      onContentChange={(content) => updatePanelContent(panel.id, content)}
                    />
                  ))}
                </SortableContext>
              </DndContext>

              {enabledPanels.length === 0 && (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  表示するパネルを選択してください
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SortablePanel({
  panel,
  isActive,
  onActivate,
  onContentChange,
}: {
  panel: InfoPanel;
  isActive: boolean;
  onActivate: () => void;
  onContentChange: (content: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: panel.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`border-2 rounded-lg p-4 cursor-move ${
        isActive
          ? "border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20"
          : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
      } ${isDragging ? "z-50" : ""}`}
    >
      <div
        {...attributes}
        {...listeners}
        className="flex items-center justify-between mb-2 pb-2 border-b border-gray-200 dark:border-gray-600"
      >
        <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <span className="text-xl">☰</span>
          {infoTypeLabels[panel.type]}
        </h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onActivate();
          }}
          className="text-xs px-2 py-1 bg-gray-200 dark:bg-gray-600 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500"
        >
          {isActive ? "編集終了" : "編集"}
        </button>
      </div>
      {isActive ? (
        <textarea
          value={panel.content}
          onChange={(e) => onContentChange(e.target.value)}
          placeholder={`${infoTypeLabels[panel.type]}を入力してください...`}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm min-h-[100px]"
          onClick={(e) => e.stopPropagation()}
        />
      ) : (
        <div className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap min-h-[50px]">
          {panel.content || (
            <span className="text-gray-400 italic">クリックして編集...</span>
          )}
        </div>
      )}
    </div>
  );
}