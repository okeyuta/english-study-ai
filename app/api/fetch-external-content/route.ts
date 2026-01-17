import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url || typeof url !== "string") {
      return NextResponse.json(
        { error: "URL is required" },
        { status: 400 }
      );
    }

    // URLの検証
    let validUrl: URL;
    try {
      validUrl = new URL(url);
      if (!["http:", "https:"].includes(validUrl.protocol)) {
        return NextResponse.json(
          { error: "Only HTTP and HTTPS URLs are allowed" },
          { status: 400 }
        );
      }
    } catch (e) {
      return NextResponse.json(
        { error: "Invalid URL format" },
        { status: 400 }
      );
    }

    // 外部サイトからコンテンツを取得
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
      redirect: "follow",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch content: ${response.statusText}` },
        { status: response.status }
      );
    }

    const html = await response.text();

    // HTMLからテキストコンテンツを抽出（簡易版）
    // より高度なパースが必要な場合は、cheerioなどのライブラリを使用
    const textContent = extractTextFromHTML(html);
    const title = extractTitleFromHTML(html);

    return NextResponse.json({
      success: true,
      title: title || extractDomainFromURL(url),
      content: textContent,
      url: url,
    });
  } catch (error: any) {
    console.error("Error fetching external content:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch external content" },
      { status: 500 }
    );
  }
}

// HTMLからテキストを抽出する簡易関数
function extractTextFromHTML(html: string): string {
  // script と style タグを除去
  let text = html
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<noscript[^>]*>[\s\S]*?<\/noscript>/gi, "");

  // HTMLタグを除去
  text = text.replace(/<[^>]+>/g, " ");

  // 複数の空白や改行を整理
  text = text
    .replace(/\s+/g, " ")
    .replace(/\n\s*\n/g, "\n\n")
    .trim();

  // 適切な長さに制限（10000文字）
  if (text.length > 10000) {
    text = text.substring(0, 10000) + "...";
  }

  return text;
}

// HTMLからタイトルを抽出
function extractTitleFromHTML(html: string): string | null {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (titleMatch && titleMatch[1]) {
    return titleMatch[1]
      .replace(/<[^>]+>/g, "")
      .trim()
      .replace(/\s+/g, " ");
  }

  // Open Graph title
  const ogTitleMatch = html.match(
    /<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']+)["']/i
  );
  if (ogTitleMatch && ogTitleMatch[1]) {
    return ogTitleMatch[1].trim();
  }

  return null;
}

// URLからドメイン名を抽出
function extractDomainFromURL(url: string): string {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace("www.", "");
  } catch {
    return "External Site";
  }
}
