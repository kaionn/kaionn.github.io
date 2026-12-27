import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ページが見つかりません — kaionn",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-wb-canvas text-wb-text flex flex-col">
      <header className="shrink-0 px-4 sm:px-6 py-4 border-b border-wb-border">
        <Link
          href="/"
          aria-label="kaionn トップへ"
          className="font-mono text-sm text-wb-text hover:text-lime-400 transition-colors duration-150"
        >
          kaionn
        </Link>
      </header>
      <main
        id="main-content"
        className="flex-1 flex flex-col justify-center px-4 sm:px-6 py-16 max-w-xl"
        tabIndex={-1}
      >
        <p className="font-mono text-sm text-lime-400">404</p>
        <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-wb-text">
          ページが見つかりません
        </h1>
        <p className="mt-4 text-base text-wb-muted">
          お探しのページは、移動したか、なくなった可能性があります。
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex self-start items-center gap-2 px-4 py-2 rounded border border-wb-border bg-wb-surface text-wb-text hover:bg-wb-elevated hover:border-lime-400/40 transition-colors duration-150"
        >
          トップへ戻る
          <span aria-hidden="true">→</span>
        </Link>
      </main>
    </div>
  );
}
