import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const SITE_URL = "https://kaionn.github.io";
const SITE_TITLE = "kaionn — 遊べるゲームと、小さなウェブアプリ";
const SITE_DESCRIPTION =
  "書いた線が空へ昇っていく書道、石が寝返るリバーシ、毎朝更新する技術ニュースと基礎解説。ブラウザで遊べる作品と、小さなウェブアプリを作っています。";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "kaionn",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0c0e",
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ja" className="dark">
      <head>
        <meta name="color-scheme" content="dark" />
      </head>
      <body className="font-sans antialiased bg-wb-canvas text-wb-text">
        {children}
      </body>
    </html>
  );
}
