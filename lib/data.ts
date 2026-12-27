export type WorkId = 'shodo' | 'reversi' | 'tech-news' | 'tech-learning'
export type StageView = WorkId | 'whoami' | 'career' | 'contact' | 'help'

export interface Work {
  id: WorkId
  title: string
  description: string
  category: 'Playable Game' | 'Daily Site'
  url: string
  tech: string[]
  cta: string
}

export const WORKS: Record<WorkId, Work> = {
  shodo: {
    id: 'shodo',
    title: '重力に従わない書道教室',
    description: '筆跡が時間とともに空へ浮かんでいく書道ゲーム。ブラウザで遊べる。',
    category: 'Playable Game',
    url: 'https://gravity-shodo.kaion-lab.com/',
    tech: ['JavaScript', 'Canvas API', 'Physics'],
    cta: '遊ぶ',
  },
  reversi: {
    id: 'reversi',
    title: '裏切りリバーシ',
    description: '裏返した石が話し返してくるリバーシ。ブラウザで遊べる。',
    category: 'Playable Game',
    url: 'https://uragiri-reversi.kaion-engin.workers.dev/',
    tech: ['TypeScript', 'Cloudflare Workers', 'AI'],
    cta: '遊ぶ',
  },
  'tech-news': {
    id: 'tech-news',
    title: 'Tech News Daily',
    description: '毎朝更新されるテック系ニュースダイジェスト。',
    category: 'Daily Site',
    url: 'https://tech-news.kaion-lab.com/',
    tech: ['Automation', 'RSS', 'Next.js'],
    cta: 'サイトを開く',
  },
  'tech-learning': {
    id: 'tech-learning',
    title: 'Tech Learning Daily',
    description: '毎日更新される、技術の基礎をやさしく解説するサイト。',
    category: 'Daily Site',
    url: 'https://tech-learn.kaion-lab.com/',
    tech: ['Automation', 'Next.js', 'AI'],
    cta: 'サイトを開く',
  },
}

export const WORK_IDS: WorkId[] = ['shodo', 'reversi', 'tech-news', 'tech-learning']

export const CHIPS = [
  'open shodo',
  'open reversi',
  'open tech-news',
  'open tech-learning',
  'whoami',
  'cat career.log',
  'contact',
  'help',
  'clear',
] as const

export const ALL_COMMANDS = [
  'open shodo',
  'open reversi',
  'open tech-news',
  'open tech-learning',
  'whoami',
  'cat career.log',
  'contact',
  'help',
  'clear',
  'ls works/',
]

export const SOCIAL = [
  { label: 'GitHub', url: 'https://github.com/kaionn' },
  { label: 'X', url: 'https://x.com/kai0nnn' },
  { label: 'Zenn', url: 'https://zenn.dev/kaion' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nakanda' },
] as const

export const CONTACT_LINKS = [
  ...SOCIAL,
  { label: 'Email', url: 'mailto:kaion.engin@gmail.com' },
] as const

export const SKILLS = [
  'TypeScript', 'JavaScript', 'React', 'Next.js',
  'Ruby on Rails', 'PostgreSQL', 'Cloudflare Workers',
  'Canvas API', 'CI/CD', 'AWS',
]

export const CAREER = [
  {
    period: '現在',
    role: 'フルスタックエンジニア',
    description: '申請・承認基盤の設計・開発・運用',
    current: true,
  },
  {
    period: '過去',
    role: '単独立ち上げ',
    description: '水槽 IoT プロジェクトの設計・実装・運用',
    current: false,
  },
  {
    period: '過去',
    role: 'バックエンドエンジニア',
    description: '広告システムの開発・運用',
    current: false,
  },
] as const

export type ViewMode = 'terminal' | 'standard'

export type StageTab = 'works' | 'about' | 'career' | 'contact'

export function stageTabOf(view: StageView): StageTab | null {
  if ((WORK_IDS as readonly string[]).includes(view)) return 'works'
  if (view === 'whoami') return 'about'
  if (view === 'career') return 'career'
  if (view === 'contact') return 'contact'
  return null
}
