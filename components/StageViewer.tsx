'use client'

import { useEffect, useRef, useState } from 'react'
import {
  WORKS, WORK_IDS, CONTACT_LINKS, SKILLS, CAREER,
  stageTabOf,
  type WorkId, type StageView, type StageTab,
} from '@/lib/data'

function WorkImage({ workId, title }: { workId: WorkId; title: string }) {
  const [errored, setErrored] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) {
      setErrored(true)
    }
  }, [workId])

  return (
    <div
      className="stage-work-frame w-full overflow-hidden rounded-lg border border-wb-border bg-[#080a0d]"
      style={{ aspectRatio: '1200 / 630' }}
    >
      {errored ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2">
          <span className="font-mono text-4xl font-bold text-wb-border select-none tracking-tight">
            {workId.slice(0, 2).toUpperCase()}
          </span>
          <span className="text-wb-muted text-xs font-mono">{title}</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={`/works/${workId}.png`}
          alt={`${title} のスクリーンショット`}
          className="w-full h-full object-contain"
          onError={() => setErrored(true)}
          loading="eager"
        />
      )}
    </div>
  )
}

function WorkStrip({
  activeId,
  onSelect,
}: {
  activeId: WorkId | null
  onSelect: (id: WorkId) => void
}) {
  return (
    <div
      className="border-t border-wb-border px-3 py-3 flex gap-2 shrink-0"
      role="tablist"
      aria-label="ワーク選択"
    >
      {WORK_IDS.map(id => {
        const w = WORKS[id]
        const active = id === activeId
        return (
          <button
            key={id}
            onClick={() => onSelect(id)}
            role="tab"
            aria-selected={active}
            className={
              [
                'flex-1 min-w-0 px-2 py-2 rounded text-left border transition-colors duration-150',
                active
                  ? 'bg-wb-elevated border-amber-500/60 text-wb-text'
                  : 'bg-wb-surface border-wb-border text-wb-muted hover:bg-wb-elevated hover:text-wb-text',
              ].join(' ')
            }
          >
            <div className="font-mono text-xs flex items-center gap-1">
              {active && <span className="text-amber-500" aria-hidden="true">▶</span>}
              <span className="truncate">{id}</span>
            </div>
            <div className="text-xs mt-0.5 truncate font-sans text-wb-muted">
              {w.title}
            </div>
          </button>
        )
      })}
    </div>
  )
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <h2 className="font-mono text-xs text-wb-muted uppercase tracking-widest shrink-0">
        {children}
      </h2>
      <div className="flex-1 h-px bg-wb-border" />
    </div>
  )
}

function WorkView({
  workId,
  onWorkSelect,
}: {
  workId: WorkId
  onWorkSelect: (id: WorkId) => void
}) {
  const work = WORKS[workId]

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 min-h-0">
        <WorkImage workId={workId} title={work.title} />

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-wb-text text-base sm:text-lg font-semibold leading-snug">
              {work.title}
            </h2>
            <p className="text-wb-muted text-sm mt-1 leading-relaxed">
              {work.description}
            </p>
          </div>
          <span className="shrink-0 px-2 py-0.5 rounded text-xs font-mono border border-wb-border text-wb-muted whitespace-nowrap">
            {work.category}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {work.tech.map(t => (
            <span
              key={t}
              className="px-2 py-0.5 rounded text-xs font-mono bg-wb-elevated border border-wb-border text-wb-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <a
          href={work.url}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex items-center gap-2
            px-4 py-2 rounded
            bg-lime-400 text-wb-canvas font-semibold text-sm
            hover:bg-lime-300 active:bg-lime-500
            transition-colors duration-150
          "
          aria-label={`${work.cta} — ${work.title}（外部サイト）`}
        >
          {work.cta}
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <WorkStrip activeId={workId} onSelect={onWorkSelect} />
    </div>
  )
}

function WhoamiView({ onWorkSelect }: { onWorkSelect: (id: WorkId) => void }) {
  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6 min-h-0">
        <div>
          <SectionHeading>about</SectionHeading>
          <p className="text-wb-text text-sm leading-relaxed">
            フルスタックエンジニア in Tokyo。
          </p>
          <p className="text-wb-muted text-sm leading-relaxed mt-1">
            申請・承認基盤を仕事で、奇妙なブラウザゲームや毎日動く技術サイトを趣味で作っています。
          </p>
        </div>

        <div>
          <SectionHeading>skills</SectionHeading>
          <div className="flex flex-wrap gap-1.5">
            {SKILLS.map(s => (
              <span
                key={s}
                className="px-2 py-0.5 rounded text-xs font-mono bg-wb-elevated border border-wb-border text-wb-muted"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading>works</SectionHeading>
          <div className="space-y-2">
            {WORK_IDS.map(id => {
              const w = WORKS[id]
              return (
                <button
                  key={id}
                  onClick={() => onWorkSelect(id)}
                  className="
                    w-full flex items-center gap-3 p-3 rounded
                    border border-wb-border bg-wb-surface
                    hover:bg-wb-elevated
                    text-left transition-colors duration-150
                    group
                  "
                >
                  <span className="font-mono text-xs text-amber-500 shrink-0 w-24 truncate">
                    {id}
                  </span>
                  <span className="text-wb-text text-sm truncate flex-1">{w.title}</span>
                  <span className="text-wb-muted text-xs shrink-0 group-hover:text-lime-400 transition-colors">
                    →
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
      <WorkStrip activeId={null} onSelect={onWorkSelect} />
    </div>
  )
}

function CareerView({ onWorkSelect }: { onWorkSelect: (id: WorkId) => void }) {
  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 min-h-0">
        <SectionHeading>career.log</SectionHeading>
        <ol className="space-y-4" role="list">
          {CAREER.map((item, i) => (
            <li key={i} className="flex gap-4">
              <div className="flex flex-col items-center gap-1 shrink-0">
                <div
                  className={`w-2 h-2 rounded-full mt-1.5 ${item.current ? 'bg-lime-400' : 'bg-wb-border'}`}
                />
                {i < CAREER.length - 1 && (
                  <div className="flex-1 w-px bg-wb-border min-h-6" />
                )}
              </div>
              <div className="pb-2 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={[
                      'font-mono text-xs px-1.5 py-0.5 rounded border whitespace-nowrap',
                      item.current
                        ? 'text-lime-400 border-lime-400/40 bg-lime-400/10'
                        : 'text-wb-muted border-wb-border',
                    ].join(' ')}
                  >
                    {item.period}
                  </span>
                  <span className="text-wb-text text-sm font-medium break-words">{item.company} / {item.role}</span>
                </div>
                <p className="text-wb-muted text-sm mt-1 leading-relaxed break-words">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <WorkStrip activeId={null} onSelect={onWorkSelect} />
    </div>
  )
}

function ContactView({ onWorkSelect }: { onWorkSelect: (id: WorkId) => void }) {
  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 min-h-0">
        <SectionHeading>links</SectionHeading>
        <div className="space-y-2">
          {CONTACT_LINKS.map(({ label, url }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center justify-between
                px-4 py-3 rounded
                border border-wb-border bg-wb-surface
                hover:bg-wb-elevated
                text-wb-muted hover:text-wb-text
                transition-colors duration-150
                group
              "
              aria-label={label === 'Email' ? 'Email を送る（外部サイト）' : `${label}（外部サイト）`}
            >
              <span className="font-mono text-sm">{label}</span>
              <span
                className="font-mono text-xs text-wb-border group-hover:text-lime-400 transition-colors"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
      <WorkStrip activeId={null} onSelect={onWorkSelect} />
    </div>
  )
}

function HelpView({ onWorkSelect }: { onWorkSelect: (id: WorkId) => void }) {
  const commands = [
    { cmd: 'open <work>', desc: 'ワークを右パネルに表示', note: 'shodo / reversi / tech-news / tech-learning' },
    { cmd: 'whoami', desc: 'プロフィールを表示' },
    { cmd: 'cat career.log', desc: 'キャリアタイムラインを表示' },
    { cmd: 'contact', desc: '連絡先・リンクを表示' },
    { cmd: 'ls works/', desc: 'ワーク一覧を表示' },
    { cmd: 'clear', desc: '画面をクリア' },
    { cmd: 'help', desc: 'このヘルプを表示' },
  ]

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 min-h-0">
        <SectionHeading>command reference</SectionHeading>
        <div className="space-y-1">
          {commands.map(({ cmd, desc, note }) => (
            <div key={cmd} className="py-2 border-b border-wb-border last:border-0">
              <div className="flex items-baseline gap-3 flex-wrap">
                <code className="font-mono text-xs text-lime-400 shrink-0">{cmd}</code>
                <span className="text-wb-muted text-sm">{desc}</span>
              </div>
              {note && (
                <p className="font-mono text-xs text-wb-border mt-0.5 pl-2"># {note}</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 p-3 rounded border border-wb-border bg-wb-elevated">
          <p className="font-mono text-xs text-wb-muted">
            <span className="text-lime-400">tip:</span>{' '}
            Tab キーで補完、↑↓ で履歴ナビゲーション
          </p>
        </div>
      </div>
      <WorkStrip activeId={null} onSelect={onWorkSelect} />
    </div>
  )
}

const STAGE_TABS: { id: StageTab; label: string; command: string }[] = [
  { id: 'works', label: '作品', command: 'open <作品>' },
  { id: 'about', label: '自己紹介', command: 'whoami' },
  { id: 'career', label: '経歴', command: 'cat career.log' },
  { id: 'contact', label: '連絡先', command: 'contact' },
]

function StageTabs({
  activeView,
  onTabSelect,
}: {
  activeView: StageView
  onTabSelect: (tab: StageTab) => void
}) {
  const activeTab = stageTabOf(activeView)
  return (
    <div
      className="shrink-0 flex items-stretch border-b border-wb-border bg-wb-surface px-2 sm:px-3"
      role="tablist"
      aria-label="ページ切り替え"
    >
      {STAGE_TABS.map(t => {
        const active = t.id === activeTab
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active}
            title={t.label + '（' + t.command + '）'}
            onClick={() => onTabSelect(t.id)}
            className={[
              'relative flex-1 sm:flex-none sm:px-4 px-2 py-2.5 text-sm whitespace-nowrap',
              'border-b-2 -mb-px transition-colors duration-150',
              active
                ? 'border-lime-400 text-wb-text font-medium'
                : 'border-transparent text-wb-muted hover:text-wb-text',
            ].join(' ')}
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}

interface StageViewerProps {
  activeView: StageView
  onWorkSelect: (id: WorkId) => void
  onTabSelect: (tab: StageTab) => void
}

export default function StageViewer({ activeView, onWorkSelect, onTabSelect }: StageViewerProps) {
  const isWork = (WORK_IDS as readonly string[]).includes(activeView)

  return (
    <section
      className="flex flex-col w-full h-full bg-wb-canvas min-h-0 overflow-hidden"
      aria-label="ライブビジュアルステージ"
    >
      <StageTabs activeView={activeView} onTabSelect={onTabSelect} />
      <div key={activeView} className="stage-in flex flex-col flex-1 min-h-0">
        {isWork ? (
          <WorkView workId={activeView as WorkId} onWorkSelect={onWorkSelect} />
        ) : activeView === 'whoami' ? (
          <WhoamiView onWorkSelect={onWorkSelect} />
        ) : activeView === 'career' ? (
          <CareerView onWorkSelect={onWorkSelect} />
        ) : activeView === 'contact' ? (
          <ContactView onWorkSelect={onWorkSelect} />
        ) : (
          <HelpView onWorkSelect={onWorkSelect} />
        )}
      </div>
    </section>
  )
}
