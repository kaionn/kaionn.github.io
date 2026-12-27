import type { CanId, Product } from "@/lib/vending";
import { CAREERS, type Career } from "@/lib/vending";

type Shape = "can" | "bottle" | "short";

const SHAPES: Record<CanId, Shape> = {
  shodo: "can",
  reversi: "can",
  "tech-news": "can",
  "tech-learning": "bottle",
  freee: "short",
  inoka: "bottle",
  yahoo: "can",
  skill: "bottle",
  secret: "short",
};

const SHAPE_PATHS: Record<Shape, string> = {
  can: "M18 24 Q18 14 28 10 H72 Q82 14 82 24 V160 Q82 169 73 173 H27 Q18 169 18 160 Z",
  bottle:
    "M40 10 H60 V30 Q60 41 70 50 Q82 60 82 76 V164 Q82 173 73 173 H27 Q18 173 18 164 V76 Q18 60 30 50 Q40 41 40 30 Z",
  short:
    "M18 66 Q18 57 27 53 H73 Q82 57 82 66 V161 Q82 169 73 173 H27 Q18 169 18 161 Z",
};

const SERIF = "Hiragino Mincho ProN, Yu Mincho, serif";
const SANS = "Hiragino Sans, Noto Sans JP, Yu Gothic, sans-serif";

export function SharedDefs() {
  const shapes: Shape[] = ["can", "bottle", "short"];
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      style={{ position: "absolute", left: 0, top: 0, overflow: "hidden" }}
    >
      <defs>
        {shapes.map((shape: Shape) => (
          <clipPath id={`vm-clip-${shape}`} key={shape}>
            <path d={SHAPE_PATHS[shape]} />
          </clipPath>
        ))}
        <linearGradient id="vm-shade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#05090f" stopOpacity="0.62" />
          <stop offset="0.14" stopColor="#05090f" stopOpacity="0.16" />
          <stop offset="0.24" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="0.36" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.74" stopColor="#05090f" stopOpacity="0.06" />
          <stop offset="1" stopColor="#05090f" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="vm-lid" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#6f7a85" />
          <stop offset="0.3" stopColor="#f4f7f9" />
          <stop offset="0.6" stopColor="#a9b3bc" />
          <stop offset="1" stopColor="#5f6973" />
        </linearGradient>
        <linearGradient id="vm-water" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#dbeef2" />
          <stop offset="0.35" stopColor="#8fc4d0" />
          <stop offset="1" stopColor="#256a80" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ArrivalLabel({ y, color }: { y: number; color: string }) {
  return (
    <g transform={`rotate(-8 50 ${y})`}>
      <rect x="22" y={y - 9} width="56" height="18" rx="2" fill={color} />
      <text
        x="50"
        y={y + 4}
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="700"
        fill="#ffffff"
        fontFamily={SANS}
      >
        本日入荷
      </text>
    </g>
  );
}

const REVERSI_DISCS: Array<[number, number]> = [
  [0, 0],
  [2, 0],
  [1, 1],
  [3, 1],
  [0, 2],
  [2, 2],
  [3, 2],
  [1, 5],
  [2, 5],
  [0, 6],
  [3, 6],
  [1, 7],
  [2, 7],
];

function ArtBody({ id, flipped }: { id: CanId; flipped: boolean }) {
  switch (id) {
    case "shodo":
      return (
        <g>
          <rect width="100" height="180" fill="#eee4cd" />
          <g stroke="#c9b994" strokeWidth="0.7" fill="none" opacity="0.8">
            <path d="M20 40 q14 6 24 1" />
            <path d="M58 34 q10 -5 22 2" />
            <path d="M24 98 q9 -7 18 0" />
            <path d="M62 120 q8 6 19 1" />
            <path d="M26 158 q14 5 28 -1" />
          </g>
          <path
            d="M27 160 C24 136 46 126 41 104 C36 82 52 72 60 56 C65 46 64 36 74 26 C72 42 76 50 68 64 C60 78 52 86 55 104 C58 126 38 138 34 162 C32 166 28 165 27 160 Z"
            fill="#17140f"
          />
          <path
            d="M38 158 C42 142 56 134 58 114"
            stroke="#17140f"
            strokeWidth="1.4"
            fill="none"
            opacity="0.6"
          />
          <circle cx="71" cy="76" r="2.4" fill="#17140f" />
          <circle cx="76" cy="68" r="1.3" fill="#17140f" />
          <circle cx="30" cy="112" r="1.7" fill="#17140f" />
          <text
            x="33"
            y="62"
            textAnchor="middle"
            fontSize="22"
            fontWeight="700"
            fill="#17140f"
            fontFamily={SERIF}
          >
            書
          </text>
          <rect x="60" y="138" width="15" height="15" rx="2" fill="#a92d22" />
          <text
            x="67.5"
            y="149.5"
            textAnchor="middle"
            fontSize="10.5"
            fill="#f7eedb"
            fontFamily={SERIF}
          >
            浮
          </text>
        </g>
      );
    case "reversi": {
      const dark = flipped ? "#f5f5f0" : "#14161a";
      const light = flipped ? "#14161a" : "#f5f5f0";
      return (
        <g>
          <rect width="50" height="180" fill={dark} />
          <rect x="50" width="50" height="180" fill={light} />
          <g stroke="#7e858c" strokeWidth="0.8">
            <path d="M34 22 V174 M50 22 V174 M66 22 V174" />
            <path d="M18 34 H82 M18 50 H82 M18 66 H82 M18 82 H82 M18 98 H82 M18 114 H82 M18 130 H82 M18 146 H82 M18 162 H82" />
          </g>
          {REVERSI_DISCS.map(([col, row]: [number, number]) => (
            <circle
              key={`${col}-${row}`}
              cx={26 + col * 16}
              cy={42 + row * 16}
              r="6"
              fill={col < 2 ? light : dark}
              stroke="#7e858c"
              strokeWidth="0.6"
            />
          ))}
          <rect x="16" y="89" width="68" height="24" fill="#8d2320" />
          <text
            x="50"
            y="106"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#ffffff"
            fontFamily={SERIF}
          >
            裏切り
          </text>
        </g>
      );
    }
    case "tech-news":
      return (
        <g>
          <rect width="100" height="180" fill="#ebe8dd" />
          <path d="M22 28 H78" stroke="#22252a" strokeWidth="2" />
          <text
            x="50"
            y="42"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#1a1d21"
            textLength="54"
            lengthAdjust="spacingAndGlyphs"
            fontFamily="Georgia, serif"
          >
            TECH NEWS
          </text>
          <path d="M22 47 H78 M22 49.5 H78" stroke="#22252a" strokeWidth="0.8" />
          <rect x="23" y="54" width="54" height="5" fill="#2b2f35" />
          <rect x="23" y="62" width="38" height="4" fill="#2b2f35" />
          <rect x="23" y="72" width="26" height="22" fill="#8d918f" />
          <path d="M23 94 L32 82 L39 89 L44 84 L49 94 Z" fill="#4f5454" />
          <g stroke="#73777b" strokeWidth="1.3">
            <path d="M53 74 H77 M53 78.5 H77 M53 83 H75 M53 87.5 H77 M53 92 H71" />
            <path d="M23 130 H47 M23 134.5 H47 M23 139 H45 M23 143.5 H47 M23 148 H47 M23 152.5 H41 M23 157 H47" />
            <path d="M53 130 H77 M53 134.5 H75 M53 139 H77 M53 143.5 H77 M53 148 H73 M53 152.5 H77 M53 157 H69" />
          </g>
          <ArrivalLabel y={112} color="#a92d22" />
        </g>
      );
    case "tech-learning":
      return (
        <g>
          <rect width="100" height="180" fill="#d7e2e6" />
          <rect y="66" width="100" height="94" fill="#fbfbf6" />
          <g stroke="#8fb0cc" strokeWidth="0.9">
            <path d="M18 76 H82 M18 86 H82 M18 96 H82 M18 106 H82 M18 116 H82 M18 126 H82 M18 136 H82 M18 146 H82 M18 156 H82" />
          </g>
          <path d="M29 66 V160" stroke="#c0605a" strokeWidth="1" />
          <text
            x="55"
            y="85"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#1f3a56"
            fontFamily={SANS}
          >
            Tech
          </text>
          <text
            x="55"
            y="98"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#1f3a56"
            textLength="46"
            lengthAdjust="spacingAndGlyphs"
            fontFamily={SANS}
          >
            Learning
          </text>
          <ArrivalLabel y={118} color="#2d6a4c" />
          <path
            d="M36 144 q5 -7 9 0 t9 0 t9 0 t9 0"
            stroke="#40505f"
            strokeWidth="1.4"
            fill="none"
          />
        </g>
      );
    case "freee":
      return (
        <g>
          <rect width="100" height="180" fill="#2a5f96" />
          <rect y="70" width="100" height="32" fill="#eef3f6" />
          <text
            x="50"
            y="92"
            textAnchor="middle"
            fontSize="19"
            fontWeight="700"
            fill="#1d466f"
            fontFamily={SANS}
          >
            freee
          </text>
          <path d="M27 116 H46" stroke="#dbe7f0" strokeWidth="2" />
          <path d="M43 112 L48 116 L43 120" stroke="#dbe7f0" strokeWidth="2" fill="none" />
          <text
            x="35"
            y="136"
            textAnchor="middle"
            fontSize="10"
            fill="#eef3f6"
            fontFamily={SANS}
          >
            申請
          </text>
          <g transform="rotate(-12 63 132)">
            <circle
              cx="63"
              cy="132"
              r="15"
              fill="#f5efe4"
              stroke="#b0342a"
              strokeWidth="2"
            />
            <text
              x="63"
              y="136"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#b0342a"
              fontFamily={SERIF}
            >
              承認
            </text>
          </g>
        </g>
      );
    case "inoka":
      return (
        <g>
          <rect width="100" height="180" fill="url(#vm-water)" />
          <path
            d="M18 70 q8 -5 16 0 t16 0 t16 0 t16 0"
            stroke="#ffffff"
            strokeWidth="1.6"
            fill="none"
            opacity="0.9"
          />
          <g fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.8">
            <circle cx="68" cy="112" r="2.6" />
            <circle cx="72" cy="102" r="1.8" />
            <circle cx="66" cy="94" r="1.3" />
          </g>
          <path
            d="M34 120 q11 -9 22 0 l7 -5 v10 l-7 -5 q-11 9 -22 0 Z"
            fill="#e0a14b"
          />
          <circle cx="40" cy="119" r="1.2" fill="#1b2a33" />
          <path
            d="M27 173 V150 M27 160 L21 152 M27 157 L34 148 M70 173 V146 M70 160 L62 150 M70 156 L78 147"
            stroke="#c97f70"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <text
            x="50"
            y="92"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#0e3a49"
            fontFamily={SANS}
          >
            イノカ
          </text>
        </g>
      );
    case "yahoo":
      return (
        <g>
          <rect width="100" height="180" fill="#7e2a2c" />
          <rect y="22" width="100" height="6" fill="#e9dfcf" />
          <rect x="24" y="38" width="52" height="42" fill="#f5f1e8" />
          <rect x="28" y="42" width="44" height="17" fill="#c9b48d" />
          <text
            x="50"
            y="55"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#4a2119"
            fontFamily={SANS}
          >
            広告
          </text>
          <path d="M28 65 H72 M28 70 H64 M28 75 H68" stroke="#8b8478" strokeWidth="1.6" />
          <path d="M37 80 V90 M63 80 V90" stroke="#e9dfcf" strokeWidth="2.4" />
          <text
            x="50"
            y="112"
            textAnchor="middle"
            fontSize="17"
            fontWeight="700"
            fill="#ffffff"
            fontFamily={SANS}
          >
            ヤフー
          </text>
          <g fill="#e9dfcf" opacity="0.9">
            <rect x="24" y="124" width="23" height="14" />
            <rect x="53" y="124" width="23" height="14" />
            <rect x="24" y="143" width="23" height="14" />
            <rect x="53" y="143" width="23" height="14" />
          </g>
        </g>
      );
    case "skill":
      return (
        <g>
          <rect width="100" height="180" fill="#b06a28" />
          <rect y="74" width="100" height="78" fill="#f4ecd8" />
          <path d="M18 78 H82 M18 148 H82" stroke="#2f5a45" strokeWidth="2" />
          <text
            x="50"
            y="102"
            textAnchor="middle"
            fontSize="17"
            fontWeight="700"
            fill="#2b241a"
            fontFamily={SANS}
          >
            スキル
          </text>
          <path
            d="M37 116 L28 125 L37 134 M63 116 L72 125 L63 134 M54 114 L46 136"
            stroke="#2f5a45"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      );
    default:
      return (
        <g>
          <rect width="100" height="180" fill="#343a42" />
          <path d="M18 72 H82 M18 156 H82" stroke="#a9b0b7" strokeWidth="1.4" />
          <text
            x="50"
            y="136"
            textAnchor="middle"
            fontSize="54"
            fontWeight="700"
            fill="#f1f3f4"
            fontFamily={SERIF}
          >
            ？
          </text>
        </g>
      );
  }
}

function CanShape({ id, flipped }: { id: CanId; flipped: boolean }) {
  const shape = SHAPES[id];
  const lidY = shape === "short" ? 53 : 10;
  return (
    <g>
      <ellipse cx="50" cy="174" rx="35" ry="4" fill="#0a1119" opacity="0.4" />
      <g clipPath={`url(#vm-clip-${shape})`}>
        <ArtBody id={id} flipped={flipped} />
      </g>
      <path d={SHAPE_PATHS[shape]} fill="url(#vm-shade)" />
      {shape === "bottle" ? (
        <g>
          <rect x="37" y="3" width="26" height="16" rx="2.5" fill="#e6ebee" />
          <path
            d="M42 5 V17 M46 5 V17 M50 5 V17 M54 5 V17 M58 5 V17"
            stroke="#9aa5ae"
            strokeWidth="1"
          />
          <rect x="37" y="3" width="26" height="16" rx="2.5" fill="url(#vm-shade)" />
        </g>
      ) : (
        <g>
          <path
            d={`M26 ${lidY + 1.5} Q18 ${lidY + 5} 18 ${lidY + 12} Q50 ${lidY + 17} 82 ${lidY + 12} Q82 ${lidY + 5} 74 ${lidY + 1.5} Z`}
            fill="url(#vm-lid)"
            opacity="0.94"
          />
          <ellipse cx="50" cy={lidY} rx="25" ry="4" fill="url(#vm-lid)" />
          <ellipse cx="50" cy={lidY} rx="20" ry="2.4" fill="#7c8791" />
          <path d="M22 169 Q50 174 78 169 L73 173.5 H27 Z" fill="url(#vm-lid)" />
        </g>
      )}
    </g>
  );
}

export function CanArt({
  id,
  flipped = false,
}: {
  id: CanId;
  flipped?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 180"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block", maxWidth: "100%", overflow: "hidden" }}
    >
      <CanShape id={id} flipped={flipped} />
    </svg>
  );
}

/* 経歴パック。3 社の缶を紙の台紙に載せて 1 つの商品にする */
const PACK_PITCH = 72;

function PackArt() {
  return (
    <svg
      viewBox="0 0 244 184"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block", maxWidth: "100%", overflow: "hidden" }}
    >
      <ellipse cx="122" cy="180" rx="118" ry="4" fill="#0a1119" opacity="0.4" />
      <path d="M8 46 Q8 38 16 38 H228 Q236 38 236 46 V178 H8 Z" fill="#b48a58" />
      <path
        d="M12 47 Q12 42 17 42 H227 Q232 42 232 47"
        stroke="#d8b582"
        strokeWidth="1.6"
        fill="none"
      />
      {CAREERS.map((career: Career, index: number) => (
        <g key={career.id} transform={`translate(${index * PACK_PITCH} 0)`}>
          <CanShape id={career.id} flipped={false} />
        </g>
      ))}
      <path d="M4 160 H240 L237 181 H7 Z" fill="#c99d68" />
      <path d="M4 160 H240" stroke="#ecd0a4" strokeWidth="2" />
      <path d="M86 162 V180 M158 162 V180" stroke="#a67c4b" strokeWidth="1.2" />
    </svg>
  );
}

export function ProductArt({
  product,
  flipped = false,
}: {
  product: Product;
  flipped?: boolean;
}) {
  return product.type === "career" ? (
    <PackArt />
  ) : (
    <CanArt id={product.id} flipped={flipped} />
  );
}

export function CapsuleArt() {
  return (
    <svg
      viewBox="0 0 100 100"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block", maxWidth: "100%" }}
    >
      <ellipse cx="50" cy="94" rx="34" ry="4" fill="#0a1119" opacity="0.45" />
      <circle cx="50" cy="51" r="41" fill="#dce6ea" opacity="0.6" />
      <g transform="rotate(-14 50 46)">
        <rect x="30" y="25" width="40" height="38" fill="#f6efd9" />
        <path
          d="M36 34 H64 M36 41 H64 M36 48 H56"
          stroke="#6d6757"
          strokeWidth="2.4"
        />
      </g>
      <path d="M9 53 A41 41 0 0 0 91 53 Q50 62 9 53 Z" fill="#59636e" />
      <path
        d="M22 34 Q30 18 46 15"
        stroke="#ffffff"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
    </svg>
  );
}
