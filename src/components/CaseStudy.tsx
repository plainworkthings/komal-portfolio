import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { caseStudy } from '../data'
import { Reveal, SectionDecor, SectionHeading } from './Reveal'

export function CaseStudy() {
  const [open, setOpen] = useState('01')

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

              <div className="mt-8 flex items-end justify-center gap-2 sm:gap-3">
                {caseStudy.phones.map((src, index) => (
                  <div
                    key={src}
                    className={`overflow-hidden rounded-[1.4rem] border-4 border-ink bg-ink shadow-xl ${
                      index === 1 ? 'h-56 w-28 sm:h-64 sm:w-36 md:h-72 md:w-40' : 'h-44 w-20 sm:h-52 sm:w-28 md:h-60 md:w-32'
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover object-top" />
                  </div>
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
