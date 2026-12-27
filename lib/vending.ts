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

/* 技術欄の技術と、公開サイトで見える動きの組 */
export interface TechPoint {
  tech: string[];
  seen: string;
}

export interface Work extends BaseProduct {
  type: "work";
  id: WorkId;
  url: string;
  kind: string;
  /* 購入直後のパネルに出す 1 行 */
  summary: string;
  ingredients: string[];
  /* ここから下は詳しい表示だけで使う */
  concept: string;
  steps: string[];
  points: TechPoint[];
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
  /* ここから下は詳しい表示だけで使う。area は lib/data.ts の description（担当範囲と技術） */
  area: string;
  story: string;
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

/* ------------------------------------------------------------------ */
/* 作品                                                                */
/* ------------------------------------------------------------------ */

interface WorkExtra {
  shortName: string;
  motion: Motion;
  summary: string;
  concept: string;
  steps: string[];
  points: TechPoint[];
  canMotion: string;
}

const WORK_EXTRA: Record<WorkId, WorkExtra> = {
  shodo: {
    shortName: "書道教室",
    motion: "float",
    summary: "重力に従わない書道を、ブラウザで遊べるゲーム。",
    concept: "書いた線が、時間とともに空へ昇っていく書道。ブラウザで遊べる。",
    steps: [
      "お題（例: 浮雲）を見て書く。「一文字」と「二文字」、お手本の「あり」と「なし」を選べる。画面の注意書きは「切り替えると線は消えます」。",
      "一画書くと、完成できるようになる。",
      "線は時間とともに浮いていく。「完成」を押すと止まる。",
      "やり直すときは「書き直す」、別のお題にするときは「お題を変える」。",
      "作品は画像として保存でき、X にも投稿できる。",
    ],
    points: [
      {
        tech: ["Canvas API", "Physics"],
        seen: "書いた線が時間とともに浮き、「完成」で止まる。",
      },
      {
        tech: ["JavaScript"],
        seen: "お題の変更、書き直し、画像の保存までをブラウザの画面で操作できる。",
      },
    ],
    canMotion: "ボタンを押すと落ちずに上へフワッと浮き上がる！",
  },
  reversi: {
    shortName: "リバーシ",
    motion: "flip",
    summary: "裏切りがテーマのリバーシを、ブラウザで遊べるゲーム。",
    concept: "寝返った石が、しゃべる。裏返した石が話し返してくるリバーシ。",
    steps: [
      "「ふたりで対戦」か「AIと対戦」を選ぶ。ふたりなら 1 台を交代で使う。AI が相手ならひとりで遊べて、強さも選べる。",
      "石を挟んで裏返すと、寝返った石が吹き出しでひと言しゃべる。",
      "いちばん寝返った石は、列伝に残る。",
    ],
    points: [
      {
        tech: ["TypeScript"],
        seen: "石が寝返ると、盤面に石の吹き出しが出る。",
      },
      { tech: ["AI"], seen: "ひとりでも、強さを選んで対戦できる。" },
      {
        tech: ["Cloudflare Workers"],
        seen: "workers.dev の URL で公開していて、ブラウザで遊べる。",
      },
    ],
    canMotion: "取り出す直前に白黒がクルッと裏返る！",
  },
  "tech-news": {
    shortName: "Tech News",
    motion: "fall",
    summary: "テックニュースを自動で集めて、毎日更新するサイト。",
    concept: "今朝のテックを、ひと目で。AI が毎朝届けるテックニュースダイジェスト。",
    steps: [
      "日付ごとに 1 ページ。冒頭に、その日の数字を並べた見出しが出る。",
      "「DEEP DIVE」の記事には、要約、箇条書き、読み解きが付く。",
      "各記事に、出典、スコア、読了時間、日付が付く。",
      "記事の下の「Quick Links」に、Dev / Data / OSS / Frontend などの分類ラベルが付いた短いリンクが並ぶ。",
    ],
    points: [
      {
        tech: ["Automation", "RSS"],
        seen: "テックニュースを自動で集めて、毎朝更新する。",
      },
      {
        tech: ["Next.js"],
        seen: "日付ごとのページに、「DEEP DIVE」の記事と短いリンクを分けて並べる。",
      },
    ],
    canMotion: "普通にガコンと落ちる。",
  },
  "tech-learning": {
    shortName: "Tech Learning",
    motion: "fall",
    summary: "技術の学びを、自動で毎日更新するサイト。",
    concept: "なぜ？が解ける、毎朝の基礎解説。技術の基礎をやさしく解説するサイト。",
    steps: [
      "号数付きで、1 日に 1 つの「なぜ？」が題になる。",
      "はじめに「3 行まとめ」がある。",
      "図と、「たとえるなら」のたとえ話で説明する。",
      "「よくある誤解」と「用語ミニ辞典」も付く。",
    ],
    points: [
      {
        tech: ["Automation", "AI"],
        seen: "技術の基礎解説を、自動で毎日更新する。",
      },
      {
        tech: ["Next.js"],
        seen: "まとめ、図、たとえ話、用語を、1 号分の読み物として見せる。",
      },
    ],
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
    steps: extra.steps,
    points: extra.points,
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
  parts: BuildPart[];
  partsNote: string;
}

const CAREER_EXTRA: Record<CareerId, CareerExtra> = {
  freee: {
    duty: "会計プロダクトの共通ワークフロー基盤（申請・承認）",
    tech: ["Go", "gRPC", "Rails API", "React", "TypeScript"],
    story:
      "承認経路エンジンから申請基盤、埋め込みウィジェットまで、申請・承認の基盤を横断で担当しています。",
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
    area: source.description,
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
    areas: [
      {
        label: "バックエンド・基盤",
        uses: [
          {
            names: ["Go", "gRPC"],
            places: ["freee"],
            use: "申請・承認の、承認経路エンジン。",
          },
          {
            names: ["Rails API"],
            places: ["freee"],
            use: "申請・承認の、申請基盤。",
          },
          {
            names: ["Java", "SpringBoot", "Kubernetes"],
            places: ["ヤフー"],
            use: "インターネット広告の入稿システム。SpringBoot はメジャーバージョンアップも担当。",
          },
        ],
      },
      {
        label: "フロントエンド・UI",
        uses: [
          {
            names: ["React", "TypeScript"],
            places: ["freee"],
            use: "申請・承認の、埋め込みウィジェット。",
          },
        ],
      },
      {
        label: "IoT・クラウド",
        uses: [
          {
            names: ["RaspberryPi", "Arduino"],
            places: ["イノカ"],
            use: "水槽 IoT システムの機器。",
          },
          {
            names: ["Rails", "AWS"],
            places: ["イノカ"],
            use: "水槽 IoT システム。機器からクラウドまで 1 人で担当。",
          },
        ],
      },
    ],
    restLabel: "",
    rest: [],
  },
  {
    label: "作品で使った技術",
    areas: [
      {
        label: "ゲーム",
        uses: [
          {
            names: ["JavaScript", "Canvas API"],
            places: ["重力に従わない書道教室"],
            use: "書いた線が、時間とともに浮く書道ゲーム。",
          },
          {
            names: ["TypeScript", "Cloudflare Workers"],
            places: ["裏切りリバーシ"],
            use: "寝返った石がしゃべるリバーシ。",
          },
        ],
      },
      {
        label: "毎日更新するサイト",
        uses: [
          {
            names: ["Next.js", "Automation"],
            places: ["Tech News Daily", "Tech Learning Daily"],
            use: "自動で毎日更新する 2 つのサイト。",
          },
          {
            names: ["RSS"],
            places: ["Tech News Daily"],
            use: "テックニュースのダイジェスト。",
          },
        ],
      },
    ],
    restLabel: "",
    rest: [],
  },
  {
    label: "そのほか",
    areas: [
      {
        label: "インフラ・自動化",
        uses: [
          {
            names: ["Terraform"],
            places: [],
            use: "AWS の基盤を組む。",
          },
          {
            names: ["Claude Code"],
            places: [],
            use: "小さなプロダクトを公開して確かめる。",
          },
        ],
      },
    ],
    restLabel: "ほかの技術",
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
