import type { Contact, ContactLabel, Work, WorkSource } from "@/lib/vending";

/* 連絡先のアイコン。色は文字と同じ currentColor */
function ContactIcon({ label }: { label: ContactLabel }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
    >
      <ContactGlyph label={label} />
    </svg>
  );
}

function ContactGlyph({ label }: { label: ContactLabel }) {
  switch (label) {
    case "GitHub":
      return (
        <path
          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
          fill="currentColor"
        />
      );
    case "X":
      return (
        <path
          d="M2 2 H5 L14 14 H11 Z M13.4 2 L8.9 7.1 M7 9.2 L2.6 14"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
      );
    case "Zenn":
      return (
        <path
          d="M4 3 H12.5 L3.5 13 H12"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
          fill="none"
        />
      );
    case "LinkedIn":
      return (
        <g fill="currentColor">
          <circle cx="3.2" cy="3.1" r="1.7" />
          <path d="M1.8 6 H4.6 V14 H1.8 Z M6.4 6 H9 V7.1 C9.5 6.3 10.4 5.8 11.5 5.8 C13.7 5.8 14.4 7.2 14.4 9.3 V14 H11.6 V9.8 C11.6 8.8 11.4 8.1 10.5 8.1 C9.6 8.1 9.2 8.8 9.2 9.8 V14 H6.4 Z" />
        </g>
      );
    case "Email":
      return (
        <path
          d="M1.5 3.2 H14.5 V12.8 H1.5 Z M1.8 3.6 L8 8.8 L14.2 3.6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
          fill="none"
        />
      );
  }
}

export function ContactLink({
  contact,
  text,
  className,
  icon = false,
}: {
  contact: Contact;
  text: string;
  className?: string;
  icon?: boolean;
}) {
  const body = icon ? (
    <>
      <ContactIcon label={contact.label} />
      <span>{text}</span>
    </>
  ) : (
    text
  );
  return contact.external ? (
    <a
      className={className}
      href={contact.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {body}
    </a>
  ) : (
    <a className={className} href={contact.url}>
      {body}
    </a>
  );
}

/* 作品を新しいタブで開くボタン。概要のパネルと詳しい表示で共通 */
export function WorkLink({ work }: { work: Work }) {
  return (
    <a
      className="vm-cta"
      href={work.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {work.cta}
      <NewTabIcon />
      <span className="vm-sr">（新しいタブ）</span>
    </a>
  );
}

/* 公開しているリポジトリへのリンク。主役の遊ぶ・開くボタンより控えめな見た目にする */
export function RepoLink({ source }: { source: WorkSource }) {
  return (
    <a
      className="vm-cta is-sub"
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {source.label} のリポジトリ
      <NewTabIcon />
      <span className="vm-sr">（新しいタブ）</span>
    </a>
  );
}

export function NewTabIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M5.5 2 H2 V12 H12 V8.5 M8 2 H12 V6 M12 2 L6.5 7.5"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    </svg>
  );
}

export type Corner = "tl" | "tr" | "bl" | "br";

export const CORNERS: Corner[] = ["tl", "tr", "bl", "br"];

/* 銘板の四隅のネジ */
export function Screw({ corner }: { corner: Corner }) {
  return (
    <svg
      className={`vm-screw is-${corner}`}
      width="8"
      height="8"
      viewBox="0 0 8 8"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="4" cy="4" r="3.6" fill="#8b97a2" stroke="#0b1016" strokeWidth="0.8" />
      <path d="M2.1 5.4 L5.9 2.6" stroke="#1b232d" strokeWidth="1.1" />
    </svg>
  );
}

export function CoinPanel() {
  return (
    <svg
      className="vm-coin"
      width="72"
      height="54"
      viewBox="0 0 72 54"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0.5" y="0.5" width="71" height="53" rx="3" fill="#2b343e" stroke="#161d25" />
      <rect x="7" y="8" width="34" height="8" rx="1.5" fill="#0b1016" />
      <path d="M10 12 H38" stroke="#66727e" strokeWidth="1.4" />
      <rect x="52" y="7" width="12" height="18" rx="6" fill="#8d98a2" />
      <rect x="57" y="10" width="2.4" height="12" rx="1" fill="#0b1016" />
      <rect x="7" y="24" width="34" height="12" rx="1.5" fill="#10171e" />
      <rect x="7" y="42" width="34" height="5" rx="2" fill="#7f8a94" />
      <circle cx="58" cy="39" r="7" fill="#7f8a94" stroke="#454f59" />
      <rect x="51.5" y="37.3" width="13" height="3.4" rx="1.5" fill="#c8d0d6" />
    </svg>
  );
}

const BARS: number[] = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1];

/* 棒の位置は描画のたびに変わらないので、モジュールの読み込み時に 1 回だけ計算する */
const BARCODE = BARS.reduce<{
  rects: Array<{ left: number; width: number }>;
  end: number;
}>(
  (acc, width: number, index: number) => ({
    rects: [...acc.rects, { left: acc.end, width }],
    end: acc.end + width + (index % 3 === 0 ? 3 : 2),
  }),
  { rects: [], end: 0 },
);

export function Barcode() {
  const { rects, end: x } = BARCODE;
  return (
    <svg
      className="vm-barcode"
      width={x}
      height="24"
      viewBox={`0 0 ${x} 24`}
      aria-hidden="true"
      focusable="false"
    >
      {rects.map((bar: { left: number; width: number }) => (
        <rect
          key={bar.left}
          x={bar.left}
          y="0"
          width={bar.width}
          height="24"
          fill="#161c22"
        />
      ))}
    </svg>
  );
}

export function AlleyWall() {
  return (
    /* 縦横比で余る左と上は、枠の外まで描いた線で埋める。はみ出しは .vm-wall が切る */
    <svg
      className="vm-alley"
      width="100%"
      height="100%"
      viewBox="0 0 1280 700"
      preserveAspectRatio="xMaxYMax meet"
      aria-hidden="true"
      focusable="false"
      style={{ maxWidth: "100%", overflow: "visible" }}
    >
      <rect x="690" y="-700" width="590" height="1400" fill="#080d17" />
      <path d="M690 -700 V700" stroke="#121b29" strokeWidth="3" />
      <g fill="none" stroke="#111a28" strokeWidth="2">
        <path d="M-1280 40 Q-520 -2 0 74 Q520 150 1156 48" />
        <path d="M-1280 60 Q-540 16 0 98 Q540 180 1156 66" />
        <path d="M1156 48 Q1220 60 1280 40" />
      </g>
      <rect x="1148" y="-700" width="17" height="1400" fill="#0d1522" />
      <path d="M1112 46 H1202 M1120 66 H1194" stroke="#141f2e" strokeWidth="6" />
      <g fill="#0b121e" stroke="#152030" strokeWidth="2">
        <rect x="1190" y="596" width="78" height="62" />
        <circle cx="1220" cy="627" r="21" />
        <rect x="1186" y="250" width="70" height="104" />
        <path d="M1221 250 V354" />
      </g>
      <path
        d="M716 -700 V610Q716 632 738 632 H760"
        fill="none"
        stroke="#101927"
        strokeWidth="9"
      />
    </svg>
  );
}
