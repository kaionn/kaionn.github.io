'use client'

import { useState, useCallback, useRef } from 'react'
import { WORKS, WORK_IDS, type WorkId, type StageView, type StageTab, type ViewMode } from '@/lib/data'
import TopBar from './TopBar'
import TerminalPane, { type Line } from './TerminalPane'
import StageViewer from './StageViewer'
import StandardProfileView from './StandardProfileView'

let _uid = 0
const uid = () => `l${_uid++}`

function line(type: Line['type'], content: Line['content']): Line {
  return { id: uid(), type, content }
}

function LsOutput() {
  return (
    <div className="font-mono text-xs space-y-0.5 mt-0.5">
      {WORK_IDS.map(id => {
        const w = WORKS[id]
        return (
          <div key={id} className="flex items-baseline gap-3">
            <span className="text-amber-500 w-24 shrink-0">{id}</span>
            <span className="text-wb-text">{w.title}</span>
            <span className="text-wb-muted text-xs ml-auto pl-2 shrink-0">
              [{w.category}]
            </span>
          </div>
        )
      })}
    </div>
  )
}

function SuggestOutput({ suggestions }: { suggestions: string[] }) {
  return (
    <div className="font-mono text-xs text-wb-muted mt-0.5">
      <span className="text-red-400">command not found.</span>
      {suggestions.length > 0 ? (
        <>
          {' '}Did you mean?{' '}
          {suggestions.map((s, i) => (
            <span key={s}>
              <span className="text-amber-500">{s}</span>
              {i < suggestions.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </>
      ) : (
        <> Type <span className="text-lime-400">help</span> to see commands.</>
      )}
    </div>
  )
}

const BOOT_LINES: Line[] = [
  line('cmd', 'whoami'),
  line(
    'out',
    'Kaion / Fullstack Engineer in Tokyo.\n申請・承認基盤のかたわら、奇妙なブラウザゲームや毎日動く技術サイトを作っています。',
  ),
  line('blank', ''),
  line('cmd', 'ls works/'),
  line('out', <LsOutput />),
  line('blank', ''),
  line('cmd', 'open shodo'),
  line('out', '→ 重力に従わない書道教室 を開きました'),
  line('blank', ''),
]

const ALL_CMDS = [
  'open shodo', 'open reversi', 'open tech-news', 'open tech-learning',
  'whoami', 'cat career.log', 'contact', 'help', 'clear', 'ls works/',
]

function closestMatches(input: string): string[] {
  const lower = input.toLowerCase()
  return ALL_CMDS.filter(c => c.includes(lower) || lower.includes(c.split(' ')[0]))
}

function processCommand(
  input: string,
  setActiveView: (v: StageView) => void,
): Line[] {
  const trimmed = input.trim()
  const parts = trimmed.split(/\s+/)
  const cmd = (parts[0] ?? '').toLowerCase()
  const arg = parts.slice(1).join(' ').toLowerCase()

  if (cmd === 'open') {
    const workId = arg as WorkId
    if ((WORK_IDS as readonly string[]).includes(workId)) {
      const work = WORKS[workId]
      setActiveView(workId)
      return [
        line('out', `→ ${work.title} を開きました`),
        line('blank', ''),
      ]
    }
    return [
      line(
        'err',
        `open: "${arg}": work not found.\nUsage: open <shodo|reversi|tech-news|tech-learning>`,
      ),
      line('blank', ''),
    ]
  }

  if (cmd === 'whoami') {
    setActiveView('whoami')
    return [
      line(
        'out',
        'Kaion / Fullstack Engineer in Tokyo.\n申請・承認基盤のかたわら、奇妙なブラウザゲームや毎日動く技術サイトを作っています。',
      ),
      line('blank', ''),
    ]
  }

  if (cmd === 'cat' && arg === 'career.log') {
    setActiveView('career')
    return [line('out', '→ career.log を表示しました'), line('blank', '')]
  }

  if (cmd === 'contact') {
    setActiveView('contact')
    return [line('out', '→ 連絡先を表示しました'), line('blank', '')]
  }

  if (cmd === 'help') {
    setActiveView('help')
    return [line('out', '→ コマンドリファレンスを表示しました'), line('blank', '')]
  }

  if (cmd === 'ls' || trimmed === 'ls works/') {
    return [line('out', <LsOutput />), line('blank', '')]
  }

  if (cmd === 'clear') {
    return []
  }

  const suggestions = closestMatches(trimmed).slice(0, 3)
  return [line('err', <SuggestOutput suggestions={suggestions} />), line('blank', '')]
}

export default function WorkbenchShell() {
  const [activeView, setActiveView] = useState<StageView>('shodo')
  const [lines, setLines] = useState<Line[]>(BOOT_LINES)
  const [mode, setMode] = useState<ViewMode>('terminal')
  const lastWorkRef = useRef<WorkId>('shodo')

  const showView = useCallback((v: StageView) => {
    if ((WORK_IDS as readonly string[]).includes(v)) {
      lastWorkRef.current = v as WorkId
    }
    setActiveView(v)
  }, [])

  const executeCommand = useCallback(
    (input: string) => {
      const trimmed = input.trim()
      if (!trimmed) return

      if (trimmed.toLowerCase() === 'clear') {
        setLines([line('hint', 'type "help" or click a command below')])
        return
      }

      const cmdLine = line('cmd', trimmed)
      const outputLines = processCommand(trimmed, showView)
      setLines(prev => [...prev, cmdLine, ...outputLines])
    },
    [showView],
  )

  const handleWorkSelect = useCallback(
    (workId: WorkId) => {
      const work = WORKS[workId]
      showView(workId)
      setLines(prev => [
        ...prev,
        line('cmd', `open ${workId}`),
        line('out', `→ ${work.title} を開きました`),
        line('blank', ''),
      ])
    },
    [showView],
  )

  const handleTabSelect = useCallback(
    (tab: StageTab) => {
      const command: Record<StageTab, string> = {
        works: 'open ' + lastWorkRef.current,
        about: 'whoami',
        career: 'cat career.log',
        contact: 'contact',
      }
      executeCommand(command[tab])
    },
    [executeCommand],
  )

  return (
    <div className="flex flex-col h-screen bg-wb-canvas overflow-hidden">
      <TopBar activeView={activeView} mode={mode} onModeChange={setMode} />

      {mode === 'standard' ? (
        <StandardProfileView />
      ) : (
        <main className="flex-1 min-h-0 overflow-hidden grid grid-cols-1 lg:grid-cols-[44%_1fr]">
          <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-wb-border h-[58vh] lg:h-auto overflow-hidden">
            <TerminalPane lines={lines} onExecute={executeCommand} />
          </div>

          <div className="flex flex-col min-h-0 overflow-hidden">
            <StageViewer
              activeView={activeView}
              onWorkSelect={handleWorkSelect}
              onTabSelect={handleTabSelect}
            />
          </div>
        </main>
      )}
    </div>
  )
}
