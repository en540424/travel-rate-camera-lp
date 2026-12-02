import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SHOW_PRO_PLUS } from "@/lib/appSpec";

export const metadata: Metadata = {
  title: {
    default: "旅レートカメラ | 値札にかざすだけで日本円がわかる海外旅行アプリ",
    template: "%s | 旅レートカメラ",
  },
  description: `海外旅行の買い物、もう暗算しない。値札にカメラをかざすだけで、自分で決めたレートの日本円がその場でわかります。リアルタイム翻訳・写真翻訳・音声入力・読み上げ・買い物カレンダー・分析・予算管理まで無料で使えます。${
    /* 2026-12-02：Pro+（有料）の2機能。AI翻訳・価格は書かない（appSpec.SHOW_PRO_PLUS が false のときは従来の文のまま） */
    SHOW_PRO_PLUS ? "有料のPro+では、買い物マップ・旅行の予定も使えます。" : ""
  }`,
  keywords: [
    "海外旅行",
    "円換算",
    "通貨換算",
    "カメラ",
    "OCR",
    "旅行アプリ",
    "買い物",
    "レート",
    "翻訳",
    "リアルタイム翻訳",
    "写真翻訳",
    "予算管理",
    "買い物カレンダー",
    ...(SHOW_PRO_PLUS ? ["買い物マップ", "旅行の予定"] : []),
  ],
  /* OGP画像は src/app/opengraph-image.tsx がコードで生成する。
     画像URLはNext.jsがデプロイ先のURLから自動で解決するため、ここには書かない
     （公開ドメインが未確定のうちに推測で metadataBase を固定しない）。 */
  openGraph: {
    title: "旅レートカメラ | 値札にかざすだけで日本円がわかる",
    description:
      "海外旅行の買い物、もう暗算しない。カメラで値札を読み取り、日本円の目安をその場で表示します。",
    type: "website",
    locale: "ja_JP",
    siteName: "旅レートカメラ",
  },
  twitter: {
    card: "summary_large_image",
    title: "旅レートカメラ | 値札にかざすだけで日本円がわかる",
    description:
      "海外旅行の買い物、もう暗算しない。カメラで値札を読み取り、日本円の目安をその場で表示します。",
  },
};

/** Next.js 14以降、themeColor等は metadata ではなく viewport から出す */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E9488",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full bg-white text-text">{children}</body>
    </html>
  );
}
