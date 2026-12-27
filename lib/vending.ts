/*
 * 自販機トップの表示用データ。
 * 作品・経歴・スキル・連絡先の実データ（URL、社名、期間、役割、技術）は lib/data.ts が正で、
 * ここでは短い名前、缶の動き、詳しい説明の手順など、自販機の見せ方だけを持つ。
 */
import {
  CAREER,
  CONTACT_LINKS,
  SKILLS,
  WORKS,
  WORK_IDS,
  type WorkId,
} from "./data";

export type { WorkId };
export type CareerId = "freee" | "inoka" | "yahoo";
/* 棚のボタン 1 つが商品 1 つ。経歴は 3 社で 1 商品 */
export type ProductId = WorkId | "career" | "skill" | "secret";
/* 絵のある缶・ボトル */
export type CanId = WorkId | CareerId | "skill" | "secret";

export type Motion = "float" | "flip" | "fall" | "note";

interface BaseProduct {
  name: string;
  shortName: string;
  tag: string;
  motion: Motion;
}

/* 見出しと説明の組。主な機能と設計上の工夫で使う */
export interface Entry {
  name: string;
  text: string;
}

/* 技術構成の 1 行。tech は名前のタグ、flow は自動更新の流れのように順番がある説明 */
export interface StackRow {
  label: string;
  tech: string[];
  text: string;
  flow?: string[];
}

export interface WorkSource {
  label: string;
  url: string;
}

export interface Work extends BaseProduct {
  type: "work";
  id: WorkId;
  url: string;
  kind: string;
  /* 購入直後のパネルに出す 1 行 */
  summary: string;
  ingredients: string[];
  /* ここから下は詳しい表示だけで使う。どの作品も同じ見出し構成で出す */
  concept: string;
  overview: string[];
  howToLabel: "遊び方" | "読み方";
  howToOrdered: boolean;
  howTo: string[];
  features: Entry[];
  stack: StackRow[];
  design: Entry[];
  /* GitHub のリポジトリが public の作品だけ入れる。private なら null */
  repo: WorkSource | null;
  canMotion: string;
  cta: string;
}

export interface CareerPack extends BaseProduct {
  type: "career";
  id: "career";
}

export interface SkillBottle extends BaseProduct {
  type: "skill";
  id: "skill";
  summary: string;
  sample: string;
}

export interface Secret extends BaseProduct {
  type: "secret";
  id: "secret";
  ingredients: string[];
  hint: string;
  notes: string[];
  /* この自販機サイト自体について、画面とリポジトリで確かめられること */
  siteNotes: Entry[];
}

export type Product = Work | CareerPack | SkillBottle | Secret;

/* 構成図の 1 区画。tech は資料に対応が書かれているときだけ入れる */
export interface BuildPart {
  name: string;
  tech: string[];
}

export interface Career {
  id: CareerId;
  /* 社名 */
  name: string;
  start: string;
  end: string;
  role: string;
  /* 購入直後のパネルに出す 1 行 */
  duty: string;
  tech: string[];
  /* ここから下は詳しい表示だけで使う */
  story: string;
  /* 対象・担当のしかたなど、役割の下に並べる行 */
  facts: Entry[];
  parts: BuildPart[];
  partsNote: string;
}

export interface SkillUse {
  names: string[];
  /* 資料に使った場所の記載がなければ空 */
  places: string[];
  use: string;
}

export interface SkillArea {
  label: string;
  uses: SkillUse[];
}

export interface SkillGroup {
  label: string;
  lead: string;
  areas: SkillArea[];
  /* 使った場所の記載がない技術。名前だけを出す */
  restLabel: string;
  rest: string[];
}

export type ContactLabel = (typeof CONTACT_LINKS)[number]["label"];

export interface Contact {
  label: ContactLabel;
  url: string;
  display: string;
  external: boolean;
}

export const OWNER = {
  handle: "Kaion",
  role: CAREER[0].role,
  place: "東京",
  intro:
    "申請・承認基盤を仕事で、奇妙なブラウザゲームや毎日動く技術サイトを趣味で作っています。",
  about:
    "API と業務ロジックから画面、Terraform で組む AWS の基盤まで、ひとつの機能を端から端まで作ります。",
} as const;

/* 一覧の冒頭に並べる自己紹介。kaionn/kaionn の README の言い回しに合わせる */
export const OWNER_POINTS: Entry[] = [
  {
    name: "仕事",
    text: "いまは業務システムの申請・承認基盤で、Go / gRPC、Rails API、React の画面を横断して開発しています。",
  },
  {
    name: "ゼロから運用まで",
    text: "水槽 IoT システムを、機器からクラウドまで 1 人で設計・構築・運用しました。",
  },
  {
    name: "AI で作って回す",
    text: "Claude Code で小さなプロダクトを公開して確かめ、毎朝自動で更新される技術サイトも回しています。",
  },
  {
    name: "趣味でも作る",
    text: "ブラウザで遊べるゲームを作っています。",
  },
];

/* 学んだことを書いている場所。連絡先の一覧とは別に、一覧と連絡先の文中だけで使う */
export const WRITING: WorkSource = {
  label: "Qiita",
  url: "https://qiita.com/kaion",
};

/* ------------------------------------------------------------------ */
/* 作品                                                                */
/* ------------------------------------------------------------------ */

interface WorkExtra {
  shortName: string;
  motion: Motion;
  summary: string;
  concept: string;
  overview: string[];
  howToLabel: "遊び方" | "読み方";
  howToOrdered: boolean;
  howTo: string[];
  features: Entry[];
  stack: StackRow[];
  design: Entry[];
  repo: WorkSource | null;
  canMotion: string;
}

const WORK_EXTRA: Record<WorkId, WorkExtra> = {
  shodo: {
    shortName: "書道教室",
    motion: "float",
    summary: "重力に従わない書道を、ブラウザで遊べるゲーム。",
    concept: "書いた線が、時間とともに空へ昇っていく書道です。ブラウザで遊べます。",
    overview: [
      "置いた墨のうち、速く走らせた細いところから上へほどけていく書道ゲームです。線は書き終えるのを待たず、置いた直後から浮きはじめます。",
      "静的な HTML / JS / CSS だけで動きます。外部 API とサーバーは使いません。書体だけ Google Fonts を読みます。",
    ],
    howToLabel: "遊び方",
    howToOrdered: true,
    howTo: [
      "「一文字」か「二文字」を選びます。半紙の形とお題の長さが変わります。一文字は正方形、二文字は縦長で、中央の折り目の上下に 1 文字ずつ書きます。開いたときは二文字です。切り替えると線は消えます（画面にも「切り替えると線は消えます」と出ます）。",
      "「お手本 なし／あり」を選びます。既定は「なし」です。選んだ側は localStorage に残ります。",
      "お題を、マウス・タッチ・ペンのどれでも書けます。",
      "置いた線は直後から上へ浮き、「完成」を押すまで浮き続けます。太さは筆の速さで決まります。ゆっくり置いた入りと止めは太くてあまり動かず、速く走らせた細いところほど速く浮きます。",
      "やり直すときは「書き直す」を押します。お題と文字数を残して、線だけ消えます。別のお題にするときは「お題を変える」です。未完成のときだけ、線を残して別の題にします。同じ題は続きません。",
      "一画書くと「完成」を押せます。押すと浮きと入力が止まり、段位と師範評が付きます。",
      "完成後は「Xに投稿」と画像ボタンが出ます。画像ボタンは「画像を共有」か「画像を保存」（PNG）です。",
    ],
    features: [
      {
        name: "浮く墨",
        text: "置いた直後から浮き、「完成」で止まります。太さは筆の速さで決まり、速く走らせた細いところほど速く浮きます。",
      },
      {
        name: "段位",
        text: "お題の字との形の一致で決まります。88% 以上で秀、75% 以上で優、65% 以上で良、それ未満は可です。良以上には、字の外へはみ出した墨が少ないこと（P ≥ 0.70）も要ります。",
      },
      {
        name: "師範評",
        text: "段位と同じ形の一致から、欠け・はみ出し・向きのずれのうち大きいものを指摘します。直近 30 件を localStorage に残し、同じ文を続けません。",
      },
      {
        name: "完成の演出",
        text: "約 1.1 秒です。段位の落款が叩きつけられ、画面が小さく揺れ、墨が飛び、師範評が一字ずつ出ます。どこかを叩くと飛ばせます。",
      },
      {
        name: "画像と X への投稿",
        text: "完成後に、作品を PNG の画像として共有または保存できます。X にも投稿できます。",
      },
      {
        name: "お題",
        text: "一文字が 16、二文字が 16 あります。",
      },
    ],
    stack: [
      {
        label: "フロント",
        tech: ["JavaScript", "Canvas API", "Pointer Events", "SVG", "localStorage"],
        text: "静的な HTML / JS / CSS です。マウス・タッチ・ペンは Pointer Events で共通に受けます。SVG は目安の枠に使い、お手本の選択と師範評の履歴は localStorage に残します。",
      },
      {
        label: "配信",
        tech: ["Cloudflare Workers"],
        text: "静的アセットとして配信します（wrangler.jsonc、スクリプトなし）。",
      },
      {
        label: "テスト・CI",
        tech: ["GitHub Actions", "Playwright"],
        text: "GitHub Actions で、Playwright（Chromium）による verify（npm run verify）を実行します。",
      },
    ],
    design: [
      {
        name: "浮きを式で決める",
        text: "入力座標と墨の状態を分けて持ちます。各点は「置いた位置」「置いた時刻」「太さ」を記録し、表示位置は（点, 置いてからの秒数）の閉形式で求めます。乱数を使わないので、同じ時刻なら同じ形になり、フレームレートに依存しません。",
      },
      {
        name: "完成で時刻を止める",
        text: "完成時は時刻を固定するので、画面と PNG は同じ凍結状態から描かれます。何度保存しても同じ PNG になります。",
      },
      {
        name: "採点は形の一致だけ",
        text: "段位は、お題の字との形の一致だけで決まります。筆の勢い・線の長さ・広がりは見ません。乱数も使いません。位置と大きさをそろえてから比べ（正規化）、率は 100 · 2PR/(P+R) です。P ははみ出しの少なさ、R は覆い率です。",
      },
      {
        name: "お手本は固定データ",
        text: "お手本の輪郭は、Shippori Mincho から事前に取り出した固定データです。書体の読み込みを待たず、書体が届かなくても同じお手本・同じ率になります。",
      },
      {
        name: "浮く前の筆跡で採点",
        text: "採点は、浮く前の置いた位置の筆跡で行います。浮いてから「完成」を押しても、率は下がりません。",
      },
      {
        name: "動きを減らす設定",
        text: "動きを減らす設定（prefers-reduced-motion）では、線は置いた位置に残ります。",
      },
    ],
    repo: null,
    canMotion: "ボタンを押すと落ちずに上へフワッと浮き上がる！",
  },
  reversi: {
    shortName: "リバーシ",
    motion: "flip",
    summary: "裏切りがテーマのリバーシを、ブラウザで遊べるゲーム。",
    concept: "寝返った石が、しゃべります。裏返した石が話し返してくるリバーシです。",
    overview: [
      "石が寝返るたびにひと言しゃべるリバーシです。ルールは普通のリバーシと同じです。",
      "違うのは、石 1 個 1 個に名前と性格があり、裏返った（寝返った）回数を覚えていることです。回数が増えると、称号と口調が変わります。",
    ],
    howToLabel: "遊び方",
    howToOrdered: true,
    howTo: [
      "「ふたりで対戦」か「AIと対戦」を選びます。ふたりなら 1 台を交代で使います。AI が相手ならひとりで遊べて、強さ（弱い・ふつう・つよい）と自分の色（黒・白・ランダム）を選べます。",
      "石を挟んで裏返すと、寝返った石が盤の上の吹き出しでひと言しゃべります。",
      "石をタップすると、その石の詳細が開きます。",
      "終局すると、最も寝返った石を主役にした「列伝」の画像（PNG 1080×1350）ができます。保存や共有もできます。",
    ],
    features: [
      {
        name: "称号と性格",
        text: "寝返った回数で称号が変わります。0 回は一途、1〜2 回は日和見、3〜4 回は風見鶏、5〜6 回は二枚舌、7 回以上は伝説の裏切り者です。性格は小心者・打算家・役者・未練者で、回数ごとの口調と掛け合わせます。",
      },
      {
        name: "バッジと王冠",
        text: "2 回以上寝返った石には回数のバッジが付き、いま最も寝返っている石には王冠が付きます。",
      },
      {
        name: "吹き出しの整理",
        text: "1 手でたくさん裏返ったときは、盤上の吹き出しを代表 1 個に絞ります。ほかはログへ 1 行にまとめます。",
      },
      {
        name: "列伝",
        text: "結果、主役（名前・称号・「N 回寝返った」・所属の遍歴・決め台詞）、2 位と 3 位、一途賞（一度も寝返らなかった最古参の石）、最大の寝返り劇、総寝返り回数と着手数を載せます。1〜3 位の称号は、裏切り王・影の参謀・寝返りの新星です。",
      },
      {
        name: "終局の演出",
        text: "石数のカウントアップ、最も寝返った石へのスポットライト、列伝カードの順に出ます。合計 3 秒以内で、タップで飛ばせます。",
      },
      {
        name: "AI との対戦",
        text: "弱いは、重み付きの抽選です（ほぼランダムで、わずかに貪欲）。ふつうは、位置の重み表で深さ 2 まで探索します。つよいは alpha-beta 法の深さ 5 で、空きが 10 以下になると読み切ります。生成 AI や外部 API は使いません。",
      },
    ],
    stack: [
      {
        label: "フロント",
        tech: ["TypeScript", "Vite"],
        text: "src/rules（ルール）、src/story（名前・称号・性格・セリフ）、src/ai、src/chronicle（列伝の集計と PNG 描画）、src/ui（画面と演出）に分けています。",
      },
      {
        label: "配信",
        tech: ["Cloudflare Workers"],
        text: "静的アセットとして配信します（workers.dev、独自ドメインなし）。サーバー側の処理と永続化は持ちません。",
      },
      {
        label: "テスト・CI",
        tech: ["Vitest", "oxlint", "tsc", "GitHub Actions"],
        text: "Vitest は Node 上で動き、ブラウザを使いません。GitHub Actions で lint → typecheck → test → build の順に実行します。",
      },
    ],
    design: [
      {
        name: "名前とセリフは seed で決まる",
        text: "名前とセリフは、固定の語と文の組み合わせです。対局ごとの seed から決まり、Math.random は使いません。同じ seed で同じ手を指せば、名前もセリフも毎回同じです。外部の API は使いません。",
      },
      {
        name: "1 局で名前が重ならない",
        text: "苗字 16 語 × 名 16 語を seed ごとに並べ替えるので、1 局のなかで名前が重複しません。",
      },
      {
        name: "AI は純関数",
        text: "AI の手は、src/ai の純関数 chooseAiMove(state, level, seed) で決めます。",
      },
      {
        name: "モジュールの依存を絞る",
        text: "rules / story / chronicle は src/types.ts だけに依存し、互いを import しません。",
      },
    ],
    repo: null,
    canMotion: "取り出す直前に白黒がクルッと裏返る！",
  },
  "tech-news": {
    shortName: "Tech News",
    motion: "fall",
    summary: "テックニュースを自動で集めて、毎日更新するサイト。",
    concept: "今朝のテックを、ひと目で。AI が毎朝届けるテックニュースダイジェストです。",
    overview: [
      "AI が毎朝届けるテックニュースダイジェストです。GitHub Actions が毎朝 06:00（JST）に起動し、WebSearch で集めたテックニュースを HTML にまとめて公開します。",
      "同じサイトに、AI 動向（火・木・土 07:00 JST）とプラグイントレンド（月・水・金 07:00 JST）のページもあります。",
      "2026 年 7 月 5 日に、CCR routine から GitHub Actions へ全面移行しました。7 月 18 日に GitHub Pages から Cloudflare Pages へ移し、同じ日にカスタムドメイン tech-news.kaion-lab.com を割り当てました。その後 Workers へ切り替え、Pages はロールバック用に残しています。",
    ],
    howToLabel: "読み方",
    howToOrdered: false,
    howTo: [
      "ヘッダーの下に、記事数・カテゴリ数・ソース数を並べた帯と、目次があります。",
      "記事は 5 つのセクションに分かれます。Top Stories / Dev & Engineering / 日本語テックコミュニティ / Code & Tools / Quick Links です。",
      "カードは 3 段階です。Featured は要点 3 つと why-it-matters と読了時間、Standard は要点 2 つと読了時間、Quick Link は見出しと 1 文だけです。",
      "カテゴリタグは AI, Dev, OSS, Security, Product, Infra, Frontend, Data の 8 種です。",
      "前日までの分は archive/ にあります。feed.xml（Atom フィード）もあります。",
    ],
    features: [
      {
        name: "毎朝の自動更新",
        text: "毎朝 06:00（JST）に、集める・書く・公開するまでが自動で進みます。",
      },
      {
        name: "3 段階のカード",
        text: "Featured・Standard・Quick Link の 3 段階で見せます。",
      },
      {
        name: "AI 動向とプラグイントレンド",
        text: "AI 動向は火・木・土の 07:00（JST）、プラグイントレンドは月・水・金の 07:00（JST）に出ます。",
      },
      {
        name: "アーカイブとフィード",
        text: "前日分を archive/ に退避します。feed.xml は Atom フィードです。",
      },
    ],
    stack: [
      {
        label: "フロント",
        tech: ["静的 HTML"],
        text: "index.html、archive/、feed.xml などの静的ファイルです。",
      },
      {
        label: "配信",
        tech: ["Cloudflare Workers Static Assets"],
        text: "静的ファイルを Workers Static Assets で配信します。",
      },
      {
        label: "自動更新の流れ",
        tech: ["GitHub Actions", "Claude Code"],
        text: "",
        flow: [
          "GitHub Actions の daily-digest.yml が、毎朝 06:00（JST）に起動します（cron 0 21 * * *）。claude-code-action が WebSearch でテックニュースを集め、HTML を生成します。Claude はファイルを作るだけで、git 操作はしません。",
          "workflow の step が、生成物（index.html / archive/ / feed.xml）に変更があり、index.html に当日の日付が含まれることを確かめます。そのうえで main へ commit / push します。前日分は archive/ に退避します。",
          "共通の deploy-current-site.yml が、最新の main を Cloudflare Workers Static Assets へ配置します。",
        ],
      },
    ],
    design: [
      {
        name: "git の書き込みをツール層で拒否",
        text: "Claude の git 書き込み系の操作は、--disallowedTools でツール層から拒否しています。prompt で禁止するだけでは守られなかった事例があったためです。",
      },
      {
        name: "公開前に確かめ、失敗を隠さない",
        text: "変更がゼロのときと、日付が合わないときは、run を失敗させます。失敗が見えるようにしています。",
      },
      {
        name: "掲載は一次ソースの直リンク",
        text: "掲載する URL は、一次ソースの記事への直リンクです。トップページやまとめサイトは載せません。",
      },
      {
        name: "同じ話題を繰り返さない",
        text: "直前の archive を読み、同じ話題の再掲載を避けます。",
      },
      {
        name: "履歴が壊れない",
        text: "アーカイブへの退避まで仕組みに含めています。",
      },
      {
        name: "運用コストを抑える",
        text: "配信用のサーバーを持たず、静的 HTML に寄せています。運用コストをほぼゼロにするためです。",
      },
    ],
    repo: {
      label: "GitHub",
      url: "https://github.com/kaionn/tech-news-daily",
    },
    canMotion: "普通にガコンと落ちる。",
  },
  "tech-learning": {
    shortName: "Tech Learning",
    motion: "fall",
    summary: "技術の学びを、自動で毎日更新するサイト。",
    concept: "なぜ？が解ける、毎朝の基礎解説です。技術の基礎をやさしく解説します。",
    overview: [
      "AI が毎朝届ける、ソフトウェア技術の基礎解説サイトです。Tech News Daily の姉妹サイトで、自動で回す仕組みは同じ形にそろえています。",
      "想定している読者は、「Web アプリは書けるが、インフラの内部動作は初学者」のエンジニアです。",
      "2026 年 12 月 27 日の時点で、第 163 号まで公開しています。",
    ],
    howToLabel: "読み方",
    howToOrdered: false,
    howTo: [
      "記事の冒頭に、号数と日付、カテゴリと難易度、読了時間があります。",
      "題は「なぜ？」の形です。続けて、3 行まとめがあります。",
      "図解と、「たとえるなら」のたとえ話で説明します。",
      "「実務でどう出会うか」と「手を動かす」が続きます。",
      "最後に、「よくある誤解」「用語ミニ辞典」「もっと深く」があります。",
    ],
    features: [
      {
        name: "毎朝の自動公開",
        text: "毎朝 06:23（JST）に、1 トピックを取り出して解説記事を生成し、公開します。",
      },
      {
        name: "ネタ帳",
        text: "topics.md の「キュー」にネタを 1 行足すだけです。インフラ・アーキテクチャ・言語・ブラウザ・AI などを入れています。キューが空のときは、Claude がカリキュラム領域と過去のアーカイブから選びます。",
      },
      {
        name: "出典付きの本文",
        text: "本文中の数値・バージョン・デフォルト値には出典を付けます。リンクは具体ページへの直リンクです。",
      },
      {
        name: "アーカイブと最近の記事",
        text: "archive/index.html と「最近の記事」を、スクリプトで再生成します。feed.xml もあります。",
      },
    ],
    stack: [
      {
        label: "フロント",
        tech: ["静的 HTML"],
        text: "静的なファイルです。",
      },
      {
        label: "配信",
        tech: ["Cloudflare"],
        text: "Cloudflare で配信する静的サイトです。",
      },
      {
        label: "自動更新の流れ",
        tech: ["GitHub Actions", "Claude Code"],
        text: "",
        flow: [
          "GitHub Actions の daily-article.yml が、毎朝 06:23（JST）に起動します。",
          "topics.md のネタ帳のキューから、1 トピックを取り出します。キューが空なら、Claude がカリキュラム領域と過去のアーカイブから選びます。",
          "claude-code-action が、初学者向けの解説記事を生成して公開します。",
          "生成物に変更があり、index.html に当日の日付が含まれることを確かめてから commit します。",
        ],
      },
      {
        label: "記事データ",
        tech: ["Python"],
        text: "記事のメタデータの一次ソースは data/articles.json です。scripts/build_archive.py が、そこから archive/index.html を決定的に再生成します。未知のカテゴリや難易度、重複、実ファイルの不在などのスキーマ違反があると、run を失敗させます。scripts/build_recent.py が「最近の記事」を再生成します。",
      },
    ],
    design: [
      {
        name: "追記だけで回る",
        text: "ネタ帳への 1 行の追記だけで、調査から公開まで自動で回る導線にしています。",
      },
      {
        name: "Tech News Daily と同じ形",
        text: "Tech News Daily とパイプラインを同型にそろえ、運用の知見を横展開できるようにしています。",
      },
      {
        name: "git の書き込みをツール層で拒否",
        text: "Claude の git 書き込みは、ツール層で拒否しています。Tech News Daily で得た教訓です。",
      },
      {
        name: "失敗を隠さない",
        text: "変更がないときと、日付が合わないときは、run を失敗させます。",
      },
      {
        name: "日付は JST 基準",
        text: "日付は JST を基準にします。",
      },
      {
        name: "再実行は追加の 1 本",
        text: "同じ日に workflow を再実行すると、置き換えではなく、追加の 1 本が生成されます。",
      },
      {
        name: "数値を発明しない",
        text: "本文中の数値・バージョン・デフォルト値には出典を付け、リンクは具体ページへの直リンクにします。",
      },
    ],
    repo: {
      label: "GitHub",
      url: "https://github.com/kaionn/tech-learning-daily",
    },
    canMotion: "こちらも普通にガコンと落ちる。",
  },
};

export const WORK_LIST: Work[] = WORK_IDS.map((id: WorkId): Work => {
  const source = WORKS[id];
  const extra = WORK_EXTRA[id];
  return {
    type: "work",
    id,
    name: source.title,
    shortName: extra.shortName,
    tag: "0円",
    motion: extra.motion,
    url: source.url,
    kind: source.category,
    summary: extra.summary,
    ingredients: source.tech,
    concept: extra.concept,
    overview: extra.overview,
    howToLabel: extra.howToLabel,
    howToOrdered: extra.howToOrdered,
    howTo: extra.howTo,
    features: extra.features,
    stack: extra.stack,
    design: extra.design,
    repo: extra.repo,
    canMotion: extra.canMotion,
    cta: source.cta,
  };
});

/* ------------------------------------------------------------------ */
/* 経歴（新しい順。棚のパック、詳細、一覧、値札の期間がすべてここを読む）   */
/* ------------------------------------------------------------------ */

interface CareerSource {
  readonly period: string;
  readonly company: string;
  readonly role: string;
  readonly description: string;
}

interface CareerExtra {
  duty: string;
  tech: string[];
  story: string;
  facts: Entry[];
  parts: BuildPart[];
  partsNote: string;
}

const CAREER_EXTRA: Record<CareerId, CareerExtra> = {
  freee: {
    duty: "会計プロダクトの共通ワークフロー基盤（申請・承認）",
    tech: ["Go", "gRPC", "Rails API", "React", "TypeScript"],
    story:
      "会計プロダクトの共通ワークフロー基盤（申請・承認）を担当しています。承認経路エンジンから申請基盤、埋め込みウィジェットまで、横断で開発しています。",
    facts: [
      {
        name: "対象",
        text: "会計プロダクトの共通ワークフロー基盤（申請・承認）",
      },
      {
        name: "担当のしかた",
        text: "承認経路エンジン、申請基盤、埋め込みウィジェットの 3 つを横断して担当",
      },
    ],
    parts: [
      { name: "承認経路エンジン", tech: ["Go", "gRPC"] },
      { name: "申請基盤", tech: ["Rails API"] },
      { name: "埋め込みウィジェット", tech: ["React", "TypeScript"] },
    ],
    partsNote: "3 つを横断して担当",
  },
  inoka: {
    duty: "水槽 IoT システムを 1 人で 0 から設計・構築・運用",
    tech: ["RaspberryPi", "Arduino", "Rails", "AWS"],
    story:
      "水槽 IoT システムを、機器からクラウドまで 1 人で 0 から設計・構築・運用しました。",
    facts: [
      { name: "対象", text: "水槽 IoT システム" },
      {
        name: "担当のしかた",
        text: "機器からクラウドまで、設計・構築・運用を 1 人で、0 から",
      },
    ],
    parts: [
      { name: "機器", tech: ["RaspberryPi", "Arduino"] },
      { name: "クラウド", tech: ["Rails", "AWS"] },
    ],
    partsNote: "設計・構築・運用を 1 人で担当",
  },
  yahoo: {
    duty: "インターネット広告の入稿システム、SpringBoot メジャー刷新",
    tech: ["Java", "SpringBoot", "Kubernetes"],
    story:
      "広告の入稿システムで、ターゲット属性の新規追加や SpringBoot のメジャーバージョンアップを担当しました。",
    facts: [
      { name: "対象", text: "インターネット広告の入稿システム" },
      {
        name: "担当したこと",
        text: "ターゲット属性の新規追加、SpringBoot のメジャーバージョンアップ",
      },
    ],
    parts: [
      { name: "ターゲット属性の新規追加", tech: [] },
      { name: "SpringBoot のメジャーバージョンアップ", tech: [] },
    ],
    partsNote: "入稿システム（Java / k8s）での取り組み",
  },
};

function buildCareer(id: CareerId, source: CareerSource): Career {
  const [start = source.period, end = ""] = source.period.split(" – ");
  return {
    id,
    name: source.company,
    start,
    end,
    role: source.role,
    ...CAREER_EXTRA[id],
  };
}

export const CAREERS: Career[] = [
  buildCareer("freee", CAREER[0]),
  buildCareer("inoka", CAREER[1]),
  buildCareer("yahoo", CAREER[2]),
];

function careerSpan(careers: Career[]): string {
  const newest = careers[0];
  const oldest = careers[careers.length - 1];
  return newest && oldest ? `${oldest.start}–${newest.end}` : "";
}

/* ------------------------------------------------------------------ */
/* スキル                                                              */
/* ------------------------------------------------------------------ */

const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "仕事で使った技術",
    lead: "会社ごとに、担当した部分と使った技術を結んでいます。",
    areas: [
      {
        label: "バックエンド・基盤",
        uses: [
          {
            names: ["Go", "gRPC"],
            places: ["freee"],
            use: "申請・承認の基盤のうち、承認経路エンジンを作っています。",
          },
          {
            names: ["Ruby on Rails"],
            places: ["freee"],
            use: "申請・承認の基盤のうち、申請基盤を Rails API として作っています。",
          },
          {
            names: ["Java", "SpringBoot", "Kubernetes"],
            places: ["ヤフー"],
            use: "インターネット広告の入稿システムです。ターゲット属性の新規追加と、SpringBoot のメジャーバージョンアップを担当しました。",
          },
        ],
      },
      {
        label: "フロントエンド・UI",
        uses: [
          {
            names: ["React", "TypeScript"],
            places: ["freee"],
            use: "申請・承認の、埋め込みウィジェットを作っています。",
          },
        ],
      },
      {
        label: "IoT・クラウド",
        uses: [
          {
            names: ["RaspberryPi", "Arduino"],
            places: ["イノカ"],
            use: "水槽 IoT システムの機器側です。",
          },
          {
            names: ["Ruby on Rails", "AWS"],
            places: ["イノカ"],
            use: "水槽 IoT システムのクラウド側です。機器からクラウドまで、1 人で設計・構築・運用しました。",
          },
        ],
      },
    ],
    restLabel: "",
    rest: [],
  },
  {
    label: "作品で使った技術",
    lead: "作品ごとに、どこで何に使ったかを結んでいます。",
    areas: [
      {
        label: "ゲーム",
        uses: [
          {
            names: ["JavaScript", "Canvas API", "Pointer Events"],
            places: ["重力に従わない書道教室"],
            use: "静的な HTML / JS / CSS で作っています。筆跡の入力を Pointer Events で受け、墨と半紙を Canvas API で描きます。",
          },
          {
            names: ["Playwright"],
            places: ["重力に従わない書道教室"],
            use: "GitHub Actions で、Chromium による verify を実行しています。",
          },
          {
            names: ["TypeScript", "Vite"],
            places: ["裏切りリバーシ"],
            use: "ルール、名前とセリフ、AI、列伝の描画、画面を、モジュールに分けて書いています。",
          },
          {
            names: ["Vitest"],
            places: ["裏切りリバーシ"],
            use: "Node 上でテストを回します。ブラウザは使いません。GitHub Actions で lint・typecheck・test・build を実行しています。",
          },
        ],
      },
      {
        label: "毎日更新するサイト",
        uses: [
          {
            names: ["Python"],
            places: ["Tech Learning Daily"],
            use: "記事のデータから、アーカイブと「最近の記事」を再生成するスクリプトを書いています。",
          },
          {
            names: ["Atom フィード"],
            places: ["Tech News Daily", "Tech Learning Daily"],
            use: "feed.xml を出しています。Tech News Daily は Atom フィードです。",
          },
        ],
      },
      {
        label: "自動化・配信",
        uses: [
          {
            names: ["GitHub Actions"],
            places: ["Tech News Daily", "Tech Learning Daily"],
            use: "毎朝の記事の生成と公開を回しています。",
          },
          {
            names: ["Claude Code"],
            places: ["Tech News Daily", "Tech Learning Daily"],
            use: "毎朝の記事の生成を、claude-code-action で動かしています。小さなプロダクトを公開して確かめる道具としても使っています。",
          },
          {
            names: ["Cloudflare Workers"],
            places: [
              "重力に従わない書道教室",
              "裏切りリバーシ",
              "Tech News Daily",
            ],
            use: "静的アセットとして配信しています。Tech Learning Daily も Cloudflare で配信する静的サイトです。",
          },
        ],
      },
    ],
    restLabel: "",
    rest: [],
  },
  {
    label: "そのほか",
    lead: "どの仕事・作品かを書いていないものです。",
    areas: [
      {
        label: "インフラ",
        uses: [
          {
            names: ["Terraform"],
            places: [],
            use: "Terraform で AWS の基盤を組みます。",
          },
        ],
      },
    ],
    restLabel: "名前だけ載せている技術",
    rest: [],
  },
];

/* 上のどの項目にも出てこない lib/data.ts の SKILLS は、最後の「ほかの技術」に名前だけ並べる */
const NAMED_SKILLS = new Set<string>(
  SKILL_GROUPS.flatMap((group: SkillGroup) =>
    group.areas.flatMap((area: SkillArea) =>
      area.uses.flatMap((use: SkillUse) => use.names),
    ),
  ),
);

export const SKILLS_VIEW: SkillGroup[] = SKILL_GROUPS.map(
  (group: SkillGroup, index: number): SkillGroup =>
    index === SKILL_GROUPS.length - 1
      ? {
          ...group,
          rest: SKILLS.filter((name: string) => !NAMED_SKILLS.has(name)),
        }
      : group,
);

/* ------------------------------------------------------------------ */
/* おまけ・連絡先                                                       */
/* ------------------------------------------------------------------ */

export const SECRET: Secret = {
  type: "secret",
  id: "secret",
  name: "？",
  shortName: "？",
  tag: "0円",
  motion: "note",
  ingredients: ["好奇心", "夜ふかし", "ひとりごと"],
  hint: "もう一度押すと、次のメモが出る。",
  notes: [
    "「あとで直す」と書いたコメントは、だいたい一番長生きする。",
    "バグは、いちばん疑っていなかった 1 行にいることが多い。",
    "浮かぶ缶は、落ちる缶より動きの調整に手がかかる。物理に逆らうのも楽ではない。",
    "変数名に悩んでいる時間も、たぶん開発時間に入る。",
    "深夜に思いついた最高のアイデアは、朝にもう一度見てから作る。",
  ],
  siteNotes: [
    {
      name: "棚の並び",
      text: "上の段（つめた〜い）は、つくったものです。下の段（あったか〜い）は、経歴とスキル、それからおまけの「？」です。",
    },
    {
      name: "缶ごとの動き",
      text: "缶の出てくる動きは 4 種類です。書道教室は上へ浮き（float）、リバーシは取り出し口で白黒が裏返ります（flip）。Tech News・Tech Learning・経歴・スキルは落ちます（fall）。「？」はメモの動きです（note）。",
    },
    {
      name: "押したあと",
      text: "缶を押すと、購入直後のパネルが開きます。そこで「くわしく見る」を押すと、この表示になります。",
    },
    {
      name: "「？」のメモ",
      text: "「？」は、もう一度押すと次のメモが出ます。メモは上の 5 つです。",
    },
    {
      name: "動き控えめと音",
      text: "画面の上にある「動き控えめ」は、OS の動きを減らす設定に合わせて始まり、ボタンで切り替えられます。「音」のボタンで、音の ON と OFF も選べます。",
    },
    {
      name: "このサイトの作り",
      text: "Next.js の静的書き出しで、React、TypeScript、Tailwind CSS で作っています。CI で lint、型検査、ビルドを通したあと、axe-core でアクセシビリティを点検しています（PC 1280×800 とスマホ 390×844、WCAG 2.x A / AA）。",
    },
  ],
};

export const CONTACTS: Contact[] = CONTACT_LINKS.map(
  (link): Contact => ({
    label: link.label,
    url: link.url,
    display: link.url.replace(/^mailto:/, "").replace(/^https?:\/\/(www\.)?/, ""),
    external: !link.url.startsWith("mailto:"),
  }),
);

/* ------------------------------------------------------------------ */
/* 商品                                                                */
/* ------------------------------------------------------------------ */

export const CAREER_PACK: CareerPack = {
  type: "career",
  id: "career",
  name: "経歴",
  shortName: "経歴",
  tag: careerSpan(CAREERS),
  motion: "fall",
};

export const SKILL_BOTTLE: SkillBottle = {
  type: "skill",
  id: "skill",
  name: "スキル",
  shortName: "スキル",
  tag: "0円",
  motion: "fall",
  summary: "仕事と作品で使った技術。",
  sample: "Go / Rails API / React / TypeScript / AWS など",
};

export const TOP_ROW: Product[] = WORK_LIST;
export const BOTTOM_ROW: Product[] = [CAREER_PACK, SKILL_BOTTLE, SECRET];
const ALL_PRODUCTS: Product[] = [...TOP_ROW, ...BOTTOM_ROW];

export function findProduct(id: ProductId): Product {
  return ALL_PRODUCTS.find((item: Product) => item.id === id) ?? SECRET;
}

/* 詳しい表示の行き先。work は「くわしく見る」で選んだ作品で、先頭に出す */
export type Topic = "all" | "career" | "work" | "skill" | "secret" | "contact";

export interface Page {
  topic: Topic;
  work: WorkId | null;
}

export const TOPICS: Array<{ id: Topic; label: string }> = [
  { id: "all", label: "一覧" },
  { id: "career", label: "経歴" },
  { id: "work", label: "作品" },
  { id: "skill", label: "スキル" },
  { id: "secret", label: "？" },
  { id: "contact", label: "連絡先" },
];

export function pageFor(product: Product): Page {
  return product.type === "work"
    ? { topic: "work", work: product.id }
    : { topic: product.type, work: null };
}

/* 詳しい表示の見出しの id。表示を切り替えたとき、フォーカスをここへ移す */
export function headingId(key: Topic | WorkId | CareerId): string {
  return `vm-more-${key}`;
}

/* 押してから詳細が開き始めるまで。表示側の動きを足しても 0.9 秒 / 0.3 秒に収まる */
export const FIRST_OPEN_MS = 620;
export const QUICK_OPEN_MS = 140;
