import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { caseStudy } from '../data'
import { Reveal, SectionDecor, SectionHeading } from './Reveal'

export function CaseStudy() {
  const [open, setOpen] = useState('01')
  const [screenIndex, setScreenIndex] = useState(0)
  const [boardIndex, setBoardIndex] = useState(0)
  const featured = [
    caseStudy.screens[screenIndex],
    caseStudy.screens[(screenIndex + 1) % caseStudy.screens.length],
    caseStudy.screens[(screenIndex + 2) % caseStudy.screens.length],
  ]

  return (
    <section id="case-study" className="relative py-20">
      <SectionDecor glyphs={['UX', '✦', '○']} />
      <div className="relative mx-auto max-w-site px-5">
        <SectionHeading
          title="Featured UX Case Study"
          subtitle="Not just final screens — the full thinking, from problem to outcome."
        />

        <Reveal>
          <div className="card grid min-w-0 overflow-hidden rounded-3xl lg:grid-cols-2">
            <div className="min-w-0 bg-soft/60 p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">{caseStudy.kicker}</p>
              <h3 className="mt-3 font-display text-3xl font-bold md:text-4xl">{caseStudy.title}</h3>
              <p className="mt-3 text-ink/70">{caseStudy.summary}</p>

              <div className="mt-8 flex items-end justify-center gap-3 sm:gap-4">
                {featured.map((screen, index) => (
                  <figure
                    key={`${screen.src}-${index}`}
                    className={`min-w-0 ${index === 1 ? 'w-[38%] max-w-[11.5rem]' : 'w-[28%] max-w-[8.5rem]'}`}
                  >
                    <img
                      src={screen.src}
                      alt={`Calm Companion ${screen.label}`}
                      className="h-auto w-full object-contain drop-shadow-xl"
                    />
                    <figcaption className="mt-2 text-center text-[11px] font-medium text-ink/60">
                      {screen.platform}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
                {caseStudy.screens.map((screen, index) => (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => setScreenIndex(index)}
                    className={`shrink-0 rounded-xl bg-white p-1 shadow-sm ring-1 ${
                      index === screenIndex ? 'ring-brand' : 'ring-ink/10'
                    }`}
                    aria-label={`Show ${screen.label}`}
                    aria-pressed={index === screenIndex}
                  >
                    <img src={screen.src} alt="" className="h-16 w-auto object-contain" />
                  </button>
                ))}
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/10">
                <img
                  src={caseStudy.boards[boardIndex].src}
                  alt={caseStudy.boards[boardIndex].label}
                  className="mx-auto max-h-[28rem] w-full object-contain"
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {caseStudy.boards.map((board, index) => (
                  <button
                    key={board.src}
                    type="button"
                    onClick={() => setBoardIndex(index)}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                      index === boardIndex ? 'bg-brand text-white' : 'bg-white text-ink/70 ring-1 ring-ink/10'
                    }`}
                  >
                    {board.label}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={caseStudy.behance}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brandDark"
                >
                  Behance Case Study ↗
                </a>
              </div>
            </div>

            <div className="min-w-0 p-4 md:p-6">
              {caseStudy.accordion.map((item) => {
                const isOpen = open === item.id
                return (
                  <div key={item.id} className="border-b border-ink/10 last:border-b-0">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 py-4 text-left"
                      onClick={() => setOpen(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-display text-lg font-bold text-brand">{item.id}</span>
                        <span className="font-semibold">{item.title}</span>
                      </span>
                      <span className="text-xl text-brand">{isOpen ? '−' : '+'}</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-4 pl-10 text-sm leading-7 text-ink/70">
                            <p>{item.body}</p>
                            <ul className="mt-3 space-y-1">
                              {item.points.map((point) => (
                                <li key={point}>✦ {point}</li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
