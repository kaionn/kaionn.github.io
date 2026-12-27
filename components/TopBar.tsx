'use client'

import type { StageView, ViewMode } from '@/lib/data'
import { SOCIAL } from '@/lib/data'

interface TopBarProps {
  activeView: StageView
  mode: ViewMode
  onModeChange: (mode: ViewMode) => void
}

const VIEW_LABEL: Record<StageView, string> = {
  shodo: 'works/shodo',
  reversi: 'works/reversi',
  'tech-news': 'works/tech-news',
  'tech-learning': 'works/tech-learning',
  whoami: '~/about',
  career: '~/career.log',
  contact: '~/contact',
  help: '~/help',
}

const MODES: { id: ViewMode; label: string; hint: string }[] = [
  { id: 'terminal', label: 'Terminal', hint: 'ターミナルで操作する表示' },
  { id: 'standard', label: '通常表示', hint: '1 ページで読める通常のプロフィール表示' },
]

function ModeToggle({ mode, onModeChange }: { mode: ViewMode; onModeChange: (m: ViewMode) => void }) {
  return (
    <div
      className="inline-flex shrink-0 items-center gap-0.5 rounded-md border border-wb-border bg-wb-canvas p-0.5"
      role="group"
      aria-label="表示モードの切り替え"
    >
      {MODES.map(m => {
        const active = m.id === mode
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => onModeChange(m.id)}
            aria-pressed={active}
            title={m.hint}
            className={[
              'rounded px-2 py-0.5 text-xs whitespace-nowrap transition-colors duration-150',
              m.id === 'terminal' ? 'font-mono' : 'font-sans',
              active
                ? 'bg-wb-elevated text-wb-text shadow-[inset_0_0_0_1px_#232931]'
                : 'text-wb-muted hover:text-wb-text',
            ].join(' ')}
          >
            {m.label}
          </button>
        )
      })}
    </div>
  )
}

export default function TopBar({ activeView, mode, onModeChange }: TopBarProps) {
  const label = mode === 'standard' ? '~/profile' : VIEW_LABEL[activeView]
  return (
    <header
      className="
        shrink-0 min-h-11 px-3 sm:px-4 py-1.5
        flex flex-wrap items-center gap-x-2 gap-y-1.5 sm:gap-x-4
        bg-wb-surface border-b border-wb-border
        font-mono text-sm
      "
      role="banner"
    >
      <div className="flex items-center gap-1.5 min-w-0 flex-1 sm:flex-none">
        <span className="hidden sm:inline text-lime-400 shrink-0">kaion@tokyo:~</span>
        <span className="hidden sm:inline text-wb-muted shrink-0">›</span>
        <span className="text-amber-500 truncate">{label}</span>
      </div>

      <div className="shrink-0 sm:ml-auto">
        <ModeToggle mode={mode} onModeChange={onModeChange} />
      </div>

      <nav
        className="flex items-center gap-1 shrink-0 basis-full sm:basis-auto justify-end"
        aria-label="ソーシャルリンク"
      >
        {SOCIAL.map(({ label: lbl, url }) => (
          <a
            key={lbl}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="
              px-2 py-0.5 rounded text-xs text-wb-muted
              hover:text-wb-text hover:bg-wb-elevated
              transition-colors duration-150
            "
            aria-label={lbl + '（外部サイト）'}
          >
            {lbl}
          </a>
        ))}
      </nav>
    </header>
  )
}
