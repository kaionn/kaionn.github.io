# kaionn.github.io

[kaionn.github.io](https://kaionn.github.io) で公開しているポートフォリオサイトです。Next.js で静的な HTML を書き出し、GitHub Pages で配信しています。

## 手元で動かす

Node.js 24 と npm を使います（CI と同じバージョンです）。

```sh
npm ci
npm run dev
```

`http://localhost:3000` で開きます。環境変数や秘密の値は要りません。

## 検査とビルド

| コマンド | すること |
| --- | --- |
| `npm run lint` | ESLint で書き方を検査する |
| `npm run typecheck` | TypeScript の型を検査する（`tsc --noEmit`） |
| `npm run build` | 静的サイトを `out/` へ書き出す |

Pull Request を出すと、GitHub Actions（`.github/workflows/ci.yml`）がこの 3 つを順に走らせます。

## GitHub Pages への公開

`main` へ push すると、GitHub Actions（`.github/workflows/deploy.yml`）が lint、型検査、ビルドを通したうえで `out/` を GitHub Pages へ公開します。手元から公開する手順はありません。

GitHub の Actions 画面から `Deploy to GitHub Pages` を手動で実行することもできます。公開されるのは `main` を選んだときだけです。

## 構成

- `app/` — ページ本体（`page.tsx`）、共通の枠（`layout.tsx`）、スタイル（`globals.css`）
- `components/` — セクションごとのコンポーネント
- `lib/` — サイトの設定値（`config.ts`）と掲載作品のデータ（`works.ts`）
- `public/` — 画像などの静的ファイル
- `docs/design.md` — 設計メモ
