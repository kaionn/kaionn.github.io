# kaionn.github.io

kaionn のポートフォリオサイトです。<https://kaionn.github.io> で公開しています。

Next.js の静的書き出し（`output: "export"`）で HTML を作り、GitHub Pages に置いています。画面の部品は Astryx（`@astryxdesign/core`）を使っています。

## 必要なもの

- Node.js 24（CI とデプロイが使う版）
- npm

## 開発

```sh
npm ci
npm run dev
```

<http://localhost:3000> で確認できます。

## 点検とビルド

| コマンド | すること |
| --- | --- |
| `npm run lint` | ESLint でコードを点検する |
| `npm run typecheck` | Next.js の型定義を作り直してから `tsc --noEmit` で型を点検する |
| `npm run build` | 静的サイトを `out/` に書き出す |
| `npm run a11y` | `out/` を axe-core で点検する（アクセシビリティ） |

`npm run a11y` は `out/` を読むので、先に `npm run build` を実行します。初回だけ、点検に使うブラウザを入れます。

```sh
npx playwright install chromium
```

### アクセシビリティ点検の中身

`scripts/a11y.mjs` が `out/` を手元のサーバーで配り、Chromium で開いて axe-core にかけます。

- 対象のページは `/` と `/404.html`
- 画面幅は PC（1280×800）とスマホ（390×844）
- 基準は WCAG 2.x の A と AA
- 外部への通信は止め、アニメーションを切った状態で測る

違反が 1 件でもあれば終了コード 1 で終わります。直すと見た目が変わるため保留にしている違反は、同じファイルの `KNOWN_ISSUES` に理由つきで書いてあります。そこにある違反は表示だけして、失敗にはしません。直したら行を消します。

## CI

`.github/workflows/ci.yml` が、プルリクエストと `main` への push のたびに次を順に実行します。

1. `npm ci`
2. `npm run lint`
3. `npm run typecheck`
4. `npm run build`
5. `npm run a11y`

## デプロイ

`.github/workflows/deploy.yml` が、`main` への push のたびに `npm run build` を実行し、`out/` を GitHub Pages に公開します。CI とは別の workflow なので、CI の結果でデプロイが止まることはありません。壊れた変更を `main` に入れないために、マージの前にプルリクエストの CI を確認します。

## ディレクトリ

| パス | 中身 |
| --- | --- |
| `app/` | ページ本体、全体のレイアウト、スタイル |
| `components/` | 画面の各セクション |
| `lib/` | 掲載内容のデータと補助関数 |
| `public/` | 画像などの静的ファイル |
| `scripts/` | 点検用のスクリプト |
| `docs/design.md` | デザインの方針 |
