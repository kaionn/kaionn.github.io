import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "ページが見つかりません — kaionn",
};

export default function NotFound() {
  return (
    <div className="site-shell bg-bg text-text">
      <div className="portfolio-layout flex min-h-screen flex-col pb-8">
        <header className="site-header">
          <Link href="/" aria-label="kaionn トップへ" className="wordmark">
            kaionn<span aria-hidden="true">.</span>
          </Link>
        </header>
        <main className="flex flex-1 flex-col items-start justify-center py-16">
          <p className="font-mono text-sm text-accent">404</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">ページが見つかりません</h1>
          <p className="mt-4 text-base text-muted">
            お探しのページは、移動したか、なくなった可能性があります。
          </p>
          <Link href="/" className="primary-link mt-8">
            トップへ戻る <span aria-hidden="true">→</span>
          </Link>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
