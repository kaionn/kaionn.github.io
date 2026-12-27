'use client'

import { useEffect, useRef, useState } from 'react'
import { WORKS, WORK_IDS, CONTACT_LINKS, SKILLS, CAREER, type WorkId } from '@/lib/data'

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
      className="w-full overflow-hidden rounded-md border border-wb-border bg-[#080a0d]"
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
          src={'/works/' + workId + '.png'}
          alt={title + ' のスクリーンショット'}
          className="w-full h-full object-contain"
          onError={() => setErrored(true)}
          loading="lazy"
        />
      )}
    </div>
  )
}

function SectionTitle({ id, index, children }: { id: string; index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-3 mb-5">
      <span className="font-mono text-xs text-lime-400" aria-hidden="true">{index}</span>
      <h2 id={id} className="text-lg sm:text-xl font-semibold text-wb-text tracking-tight">
        {children}
      </h2>
      <div className="flex-1 h-px bg-wb-border self-center" />
    </div>
  )
}

const NAV = [
  { href: '#about', label: '自己紹介' },
  { href: '#works', label: '作品' },
  { href: '#career', label: '経歴' },
  { href: '#contact', label: '連絡先' },
]

export default function StandardProfileView() {
  return (
    <main className="flex-1 min-h-0 overflow-y-auto bg-wb-canvas" aria-label="通常表示のプロフィール">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 py-8 sm:py-12 space-y-14 sm:space-y-16">
        <header className="space-y-5">
          <p className="font-mono text-xs text-wb-muted">kaion / profile</p>
          <div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-wb-text">Kaion</h1>
            <p className="mt-2 text-wb-muted text-sm sm:text-base">
              フルスタックエンジニア <span className="text-wb-border">/</span> 東京
            </p>
          </div>
          <p className="text-wb-text text-sm sm:text-base leading-relaxed max-w-prose">
            申請・承認基盤のかたわら、奇妙なブラウザゲームや毎日動く技術サイトを作っています。
          </p>
          <nav aria-label="ページ内リンク" className="flex flex-wrap gap-1.5">
            {NAV.map(n => (
              <a
                key={n.href}
                href={n.href}
                className="px-2.5 py-1 rounded border border-wb-border bg-wb-surface text-xs text-wb-muted hover:text-wb-text hover:bg-wb-elevated transition-colors duration-150"
              >
                {n.label}
              </a>
            ))}
          </nav>
        </header>

        <section aria-labelledby="about-title" id="about" className="scroll-mt-6">
          <SectionTitle id="about-title" index="01">自己紹介</SectionTitle>
          <div className="rounded-lg border border-wb-border bg-wb-surface p-4 sm:p-5 space-y-4">
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-wb-muted">名前</dt>
              <dd className="text-wb-text">Kaion</dd>
              <dt className="text-wb-muted">職種</dt>
              <dd className="text-wb-text">フルスタックエンジニア</dd>
              <dt className="text-wb-muted">拠点</dt>
              <dd className="text-wb-text">東京</dd>
            </dl>
            <p className="text-wb-muted text-sm leading-relaxed">
              仕事では申請・承認基盤の設計・開発・運用を担当し、個人では遊べるブラウザゲームと、毎日更新される技術サイトを作っています。
            </p>
            <div>
              <h3 className="font-mono text-xs text-wb-muted uppercase tracking-widest mb-2">skills</h3>
              <ul className="flex flex-wrap gap-1.5">
                {SKILLS.map(s => (
                  <li
                    key={s}
                    className="px-2 py-0.5 rounded text-xs font-mono bg-wb-elevated border border-wb-border text-wb-muted"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="works-title" id="works" className="scroll-mt-6">
          <SectionTitle id="works-title" index="02">作品一覧</SectionTitle>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WORK_IDS.map(id => {
              const w = WORKS[id]
              return (
                <li
                  key={id}
                  className="flex flex-col rounded-lg border border-wb-border bg-wb-surface p-1.5"
                >
                  <WorkImage workId={id} title={w.title} />
                  <div className="flex flex-col flex-1 px-2.5 pt-3 pb-2.5 gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-wb-text text-base font-semibold leading-snug">{w.title}</h3>
                      <span className="shrink-0 px-2 py-0.5 rounded text-[11px] font-mono border border-wb-border text-wb-muted whitespace-nowrap">
                        {w.category}
                      </span>
                    </div>
                    <p className="text-wb-muted text-sm leading-relaxed flex-1">{w.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {w.tech.map(t => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-wb-elevated border border-wb-border text-wb-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={w.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex self-start items-center gap-2 px-3 py-1.5 rounded bg-lime-400 text-wb-canvas font-semibold text-sm hover:bg-lime-300 active:bg-lime-500 transition-colors duration-150"
                      aria-label={w.cta + ' — ' + w.title + '（外部サイト）'}
                    >
                      {w.cta}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-labelledby="career-title" id="career" className="scroll-mt-6">
          <SectionTitle id="career-title" index="03">経歴</SectionTitle>
          <ol className="rounded-lg border border-wb-border bg-wb-surface p-4 sm:p-5 space-y-4">
            {CAREER.map((item, i) => (
              <li key={i} className="flex gap-4">
                <div className="flex flex-col items-center gap-1 shrink-0">
                  <div className={'w-2 h-2 rounded-full mt-1.5 ' + (item.current ? 'bg-lime-400' : 'bg-wb-border')} />
                  {i < CAREER.length - 1 && <div className="flex-1 w-px bg-wb-border min-h-6" />}
                </div>
                <div className="pb-1 min-w-0">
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
        </section>

        <section aria-labelledby="contact-title" id="contact" className="scroll-mt-6">
          <SectionTitle id="contact-title" index="04">連絡先・リンク</SectionTitle>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {CONTACT_LINKS.map(({ label, url }) => {
              const external = !url.startsWith('mailto:')
              return (
                <li key={label}>
                  <a
                    href={url}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="flex items-center justify-between px-4 py-3 rounded border border-wb-border bg-wb-surface hover:bg-wb-elevated text-wb-muted hover:text-wb-text transition-colors duration-150 group"
                    aria-label={external ? label + '（外部サイト）' : 'Email を送る'}
                  >
                    <span className="font-mono text-sm">{label}</span>
                    <span className="flex items-center gap-2 min-w-0">
                      {label === 'Email' && (
                        <span className="font-mono text-xs text-wb-muted truncate">
                          {url.replace('mailto:', '')}
                        </span>
                      )}
                      <span
                        className="font-mono text-xs text-wb-border group-hover:text-lime-400 transition-colors"
                        aria-hidden="true"
                      >
                        {external ? '↗' : '→'}
                      </span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </section>

        <footer className="pt-2 border-t border-wb-border">
          <p className="font-mono text-xs text-wb-muted pt-4">
            ターミナルで操作したいときは、上部の「Terminal」に切り替えてください。
          </p>
        </footer>
      </div>
    </main>
  )
}
