'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import type { ReactNode } from 'react'
import { ALL_COMMANDS, CHIPS } from '@/lib/data'

export interface Line {
  id: string
  type: 'cmd' | 'out' | 'err' | 'hint' | 'blank'
  content: ReactNode
}

interface TerminalPaneProps {
  lines: Line[]
  onExecute: (input: string) => void
}

const CHIP_HINTS: Record<string, string> = {
  'open shodo': '作品',
  'open reversi': '作品',
  'open tech-news': '作品',
  'open tech-learning': '作品',
  whoami: '自己紹介',
  'cat career.log': '経歴',
  contact: '連絡先',
  help: '使い方',
  clear: '消去',
}

function PromptLabel() {
  return (
    <span className="font-mono text-xs sm:text-sm shrink-0 select-none">
      <span className="text-lime-400">kaion</span>
      <span className="text-wb-muted">@tokyo:~$</span>
    </span>
  )
}

export default function TerminalPane({ lines, onExecute }: TerminalPaneProps) {
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState<string[]>([])
  const [historyPos, setHistoryPos] = useState(-1)
  const [savedInput, setSavedInput] = useState('')

  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const initialLinesRef = useRef(lines)

  useEffect(() => {
    const log = logRef.current
    if (!log) return
    if (lines === initialLinesRef.current) {
      log.scrollTop = 0
      return
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    log.scrollTo({ top: log.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [lines])

  const handleExecute = useCallback(
    (cmd: string) => {
      const trimmed = cmd.trim()
      if (!trimmed) return
      setCmdHistory(prev => [trimmed, ...prev])
      setHistoryPos(-1)
      setSavedInput('')
      setInput('')
      onExecute(trimmed)
    },
    [onExecute],
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        handleExecute(input)
        return
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault()
        if (cmdHistory.length === 0) return
        if (historyPos === -1) setSavedInput(input)
        const next = Math.min(historyPos + 1, cmdHistory.length - 1)
        setHistoryPos(next)
        setInput(cmdHistory[next] ?? '')
        return
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        if (historyPos <= 0) {
          setHistoryPos(-1)
          setInput(savedInput)
          return
        }
        const next = historyPos - 1
        setHistoryPos(next)
        setInput(cmdHistory[next] ?? '')
        return
      }

      if (e.key === 'Tab') {
        e.preventDefault()
        const prefix = input.toLowerCase()
        if (!prefix) return
        const matches = ALL_COMMANDS.filter(c => c.startsWith(prefix))
        if (matches.length === 0) return
        if (matches.length === 1) {
          setInput(matches[0])
          return
        }
        let common = matches[0]
        for (const m of matches) {
          while (!m.startsWith(common)) {
            common = common.slice(0, -1)
          }
        }
        setInput(common)
        return
      }
    },
    [input, cmdHistory, historyPos, savedInput, handleExecute],
  )

  return (
    <section
      className="
        flex flex-col
        bg-wb-surface
        lg:border-r border-wb-border
        min-h-0
      "
      aria-label="インタラクティブターミナル"
    >
      <div
        ref={logRef}
        className="
          terminal-log flex-1 overflow-y-auto
          p-4 font-mono text-xs sm:text-sm
          min-h-0
        "
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="ターミナル出力"
      >
        {lines.map(line => (
          <div
            key={line.id}
            className={
              line.type === 'blank' ? 'h-3' : 'leading-relaxed mb-0.5'
            }
          >
            {line.type === 'cmd' && (
              <div className="flex items-start gap-2">
                <PromptLabel />
                <span className="text-wb-text break-all">{line.content}</span>
              </div>
            )}
            {line.type === 'out' && (
              <div className="text-wb-muted whitespace-pre-wrap pl-0 mt-0.5">
                {line.content}
              </div>
            )}
            {line.type === 'err' && (
              <div className="text-red-400 whitespace-pre-wrap mt-0.5">
                {line.content}
              </div>
            )}
            {line.type === 'hint' && (
              <div className="text-wb-muted text-xs italic mt-1">
                {line.content}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="border-t border-wb-border px-3 pt-2 pb-2">
        <p id="chip-hint" className="text-[11px] leading-none text-wb-muted mb-2 font-sans">
          クリックでも入力でも動きます
        </p>
        <div
          className="flex flex-wrap gap-1.5"
          role="toolbar"
          aria-label="クイックコマンド"
          aria-describedby="chip-hint"
        >
          {CHIPS.map(chip => {
            const hint = CHIP_HINTS[chip]
            return (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  handleExecute(chip)
                  inputRef.current?.focus()
                }}
                className="
                  inline-flex items-baseline gap-1.5
                  px-2 py-0.5 rounded text-xs font-mono
                  bg-wb-elevated border border-wb-border
                  text-wb-muted hover:text-lime-400 hover:border-lime-400/40
                  transition-colors duration-150
                  active:scale-95
                "
              >
                <span>{chip}</span>
                {hint && (
                  <span className="font-sans text-[10px] text-wb-muted/80">
                    {hint}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className="border-t border-wb-border px-3 py-2 flex items-center gap-2">
        <PromptLabel />
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => { setInput(e.target.value); setHistoryPos(-1) }}
          onKeyDown={handleKeyDown}
          className="
            flex-1 bg-transparent
            font-mono text-xs sm:text-sm text-wb-text
            outline-none caret-lime-400
            tabular-nums
          "
          placeholder="type a command…"
          aria-label="コマンド入力（Enterで実行、↑↓で履歴、Tabで補完）"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
        />
        <span
          className="cursor-blink w-1.5 h-4 bg-lime-400 rounded-sm shrink-0"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
