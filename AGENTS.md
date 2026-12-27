# AGENTS.md

Project-specific guidance for AI coding agents.

## 技術スタック

- Next.js 16.2.10（`output: "export"` 静的書き出し）
- React 19.2.4
- Tailwind CSS v4（`@tailwindcss/postcss`）
- TypeScript
- ESLint 9 flat config（`eslint.config.mjs`）

ソースは `app/` `components/` `lib/` にある（`src/` ディレクトリは無い）。  
`tsconfig` の `@/*` パスは `./*`（リポジトリルート）に解決される。

## ディレクトリ

| パス | 中身 |
| --- | --- |
| `app/` | ページ本体（`page.tsx`）、レイアウト（`layout.tsx`）、スタイル（`globals.css`）、favicon（`icon.svg`、`apple-icon.png`）|
| `components/` | UI コンポーネント（`WorkbenchShell`、`TerminalPane`、`StageViewer`、`StandardProfileView`、`TopBar`）|
| `lib/data.ts` | 作品・経歴・リンク・コマンドなどの定数とデータ |
| `public/` | 静的ファイル（`og.png`、`works/*.png`、`.nojekyll`）|
| `scripts/` | アクセシビリティ点検スクリプト（`a11y.mjs`）|

## カラートークン

Tailwind v4 の `@theme` で定義したダーク専用パレット：

| クラス例 | 用途 |
| --- | --- |
| `bg-wb-canvas` / `text-wb-canvas` | 最も暗い背景（`#0a0c0e`）|
| `bg-wb-surface` | カード・ペイン背景（`#101317`）|
| `bg-wb-elevated` | ホバー・選択状態の浮き上がり（`#161b22`）|
| `border-wb-border` | ボーダー（`#232931`）|
| `text-wb-text` | 本文テキスト（`#e8edf2`）|
| `text-wb-muted` | 副テキスト（`#9aa5b1`）|

アクセントカラーは Tailwind 標準の `lime-400` と `amber-500`。

## CI コマンド

```sh
npm ci
npm run lint
npm run typecheck   # next typegen && tsc --noEmit
npm run build       # out/ に書き出し
npx playwright install chromium  # 初回のみ
npm run a11y        # axe-core で / と /404.html を点検
```

## アクセシビリティ

- 対象ページ: `/` と `/404.html`
- 画面幅: PC 1280×800、スマホ 390×844
- 基準: WCAG 2.x A / AA
- 違反 1 件で失敗。例外なし。`scripts/a11y.mjs` と `.github/workflows/` は変更しない。
