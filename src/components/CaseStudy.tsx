import { useState } from 'react'
import { caseStudy } from '../data'
import { Reveal, SectionHeading } from './Reveal'

export function CaseStudy() {
  const [open, setOpen] = useState('01')
  const [screenIndex, setScreenIndex] = useState(0)
  const [boardIndex, setBoardIndex] = useState(0)
  const screen = caseStudy.screens[screenIndex]
  const board = caseStudy.boards[boardIndex]

  return (
    <section id="case-study" className="border-y border-line bg-wash py-20">
      <div className="mx-auto max-w-site px-5">
        <SectionHeading
          eyebrow="Case Study"
          title="Calm Companion"
          subtitle={caseStudy.summary}
        />

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-2xl border border-line bg-white p-5 md:p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-ink">{screen.label}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-muted">{screen.platform}</p>
              </div>
              <div className="mt-5 flex justify-center rounded-2xl bg-mist px-6 py-8">
                <img
                  src={screen.src}
                  alt={`Calm Companion ${screen.label}`}
                  className="max-h-[32rem] w-auto max-w-full object-contain"
                />
              </div>
              <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                {caseStudy.screens.map((item, index) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setScreenIndex(index)}
                    className={`shrink-0 rounded-xl border bg-white p-1 ${
                      index === screenIndex ? 'border-ink' : 'border-line'
                    }`}
                    aria-label={`Show ${item.label}`}
                    aria-pressed={index === screenIndex}
                  >
                    <img src={item.src} alt="" className="h-16 w-auto object-contain" />
                  </button>
                ))}
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-mist">
                <img src={board.src} alt={board.label} className="mx-auto max-h-[28rem] w-full object-contain" />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {caseStudy.boards.map((item, index) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setBoardIndex(index)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                      index === boardIndex ? 'bg-ink text-white' : 'border border-line bg-white text-body'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <a
                href={caseStudy.behance}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex text-sm font-medium text-accent hover:text-accentDark"
              >
                View case study on Behance ↗
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-line bg-white">
              {caseStudy.accordion.map((item) => {
                const isOpen = open === item.id
                return (
                  <div key={item.id} className="border-b border-line last:border-b-0">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      onClick={() => setOpen(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-xs font-semibold tracking-[0.14em] text-muted">{item.id}</span>
                        <span className="font-display text-base font-semibold tracking-tight text-ink">{item.title}</span>
                      </span>
                      <span className="text-lg text-muted">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen ? (
                      <div className="px-5 pb-5 text-sm leading-7 text-body">
                        <p>{item.body}</p>
                        <ul className="mt-3 space-y-1 text-body">
                          {item.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
