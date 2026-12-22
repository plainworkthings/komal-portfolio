import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { caseStudy } from '../data'
import { Reveal, SectionHeading } from './Reveal'

type PlatformFilter = 'All' | 'iOS' | 'Android'

type ViewerItem = {
  src: string
  label: string
  meta?: string
}

const phoneImageClass =
  'h-auto w-auto max-h-[26rem] max-w-[min(100%,12.5rem)] object-contain drop-shadow-[0_22px_40px_rgba(0,0,0,0.45)]'

export function CaseStudy() {
  const [open, setOpen] = useState('01')
  const [platform, setPlatform] = useState<PlatformFilter>('All')
  const [screenIndex, setScreenIndex] = useState(0)
  const [slideIndex, setSlideIndex] = useState(0)
  const [viewer, setViewer] = useState<{ items: ViewerItem[]; index: number } | null>(null)

  const screens = useMemo(
    () => caseStudy.screens.filter((screen) => platform === 'All' || screen.platform === platform),
    [platform],
  )

  const safeIndex = screens.length ? screenIndex % screens.length : 0
  const active = screens[safeIndex]
  const previous = screens[(safeIndex - 1 + screens.length) % screens.length]
  const next = screens[(safeIndex + 1) % screens.length]

  const showScreen = (index: number) => {
    if (!screens.length) return
    setScreenIndex((index + screens.length) % screens.length)
  }

  const openScreens = () => {
    setViewer({
      items: screens.map((screen) => ({ src: screen.src, label: screen.label, meta: screen.platform })),
      index: safeIndex,
    })
  }

  const slide = caseStudy.boards[slideIndex]

  const openSlides = (index: number) => {
    setViewer({
      items: caseStudy.boards.map((board) => ({ src: board.src, label: board.label })),
      index,
    })
  }

  return (
    <section id="case-study" className="border-y border-line bg-wash py-20">
      <div className="mx-auto max-w-site px-5">
        <SectionHeading eyebrow="Case Study" title="Calm Companion" subtitle={caseStudy.summary} />

        <Reveal>
          <div className="overflow-hidden rounded-3xl bg-zinc-950 text-white shadow-lift">
            <div className="flex flex-col gap-4 border-b border-white/10 px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">Prototype screens</p>
                <p className="mt-1 font-display text-lg font-semibold tracking-tight text-white">
                  {active?.label ?? 'Calm Companion'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['All', 'iOS', 'Android'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setPlatform(item)
                      setScreenIndex(0)
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-sm transition ${
                      platform === item ? 'bg-white text-ink' : 'border border-white/15 text-zinc-300 hover:text-white'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative px-4 py-10 md:px-12 md:py-12">
              <button
                type="button"
                onClick={() => showScreen(safeIndex - 1)}
                className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xl text-white hover:bg-white/10 md:left-6"
                aria-label="Previous screen"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => showScreen(safeIndex + 1)}
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xl text-white hover:bg-white/10 md:right-6"
                aria-label="Next screen"
              >
                ›
              </button>

              <div className="mx-auto flex max-w-4xl items-center justify-center gap-6 md:gap-10">
                {screens.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => showScreen(safeIndex - 1)}
                    className="hidden md:block"
                    aria-label={`Show ${previous.label}`}
                  >
                    <img src={previous.src} alt="" className={phoneImageClass} />
                  </button>
                ) : null}

                {active ? (
                  <button type="button" onClick={openScreens} className="shrink-0" aria-label={`Expand ${active.label}`}>
                    <img
                      src={active.src}
                      alt={`Calm Companion ${active.label}`}
                      className={`${phoneImageClass} max-h-[28rem] md:max-h-[26rem]`}
                    />
                  </button>
                ) : null}

                {screens.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => showScreen(safeIndex + 1)}
                    className="hidden md:block"
                    aria-label={`Show ${next.label}`}
                  >
                    <img src={next.src} alt="" className={phoneImageClass} />
                  </button>
                ) : null}
              </div>

              <div className="mt-7 flex flex-col items-center gap-2 text-center">
                <p className="text-sm text-zinc-300">
                  {active?.platform} · {safeIndex + 1} / {screens.length}
                </p>
                <button type="button" onClick={openScreens} className="text-sm font-medium text-white hover:underline">
                  Expand screen
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-14">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Case Study Slides</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">Presentation boards</h3>
            </div>
            <a
              href={caseStudy.behance}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-accent hover:text-accentDark"
            >
              View case study on Behance ↗
            </a>
          </div>

          <div className="rounded-3xl border border-line bg-white px-3 py-6 md:px-6 md:py-8">
            <div className="relative flex items-center justify-center px-14 md:px-16">
              <button
                type="button"
                onClick={() => setSlideIndex((slideIndex - 1 + caseStudy.boards.length) % caseStudy.boards.length)}
                className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-xl text-ink hover:border-zinc-400"
                aria-label="Previous slide"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => openSlides(slideIndex)}
                className="max-w-full"
                aria-label={`Expand ${slide.label}`}
              >
                <img
                  src={slide.src}
                  alt={slide.label}
                  className="mx-auto h-auto max-h-[68vh] w-auto max-w-full object-contain"
                />
              </button>
              <button
                type="button"
                onClick={() => setSlideIndex((slideIndex + 1) % caseStudy.boards.length)}
                className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-xl text-ink hover:border-zinc-400"
                aria-label="Next slide"
              >
                ›
              </button>
            </div>
            <p className="mt-4 text-center text-sm font-medium text-ink">{slide.label}</p>
            <p className="mt-1 text-center text-sm text-muted">
              {slideIndex + 1} / {caseStudy.boards.length}
            </p>
          </div>

          <div className="mt-4 flex items-end gap-3 overflow-x-auto pb-2">
            {caseStudy.boards.map((board, index) => (
              <button
                key={board.src}
                type="button"
                onClick={() => setSlideIndex(index)}
                className={`shrink-0 rounded-2xl border bg-white p-2 ${
                  index === slideIndex ? 'border-ink' : 'border-line'
                }`}
                aria-label={`Show ${board.label}`}
                aria-pressed={index === slideIndex}
              >
                <img src={board.src} alt="" className="h-24 w-auto max-w-none object-contain" />
              </button>
            ))}
          </div>
        </div>

        <Reveal className="mt-14">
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

      <CaseStudyViewer
        viewer={viewer}
        onClose={() => setViewer(null)}
        onPrev={() =>
          setViewer((current) =>
            current
              ? { ...current, index: (current.index - 1 + current.items.length) % current.items.length }
              : current,
          )
        }
        onNext={() =>
          setViewer((current) =>
            current ? { ...current, index: (current.index + 1) % current.items.length } : current,
          )
        }
      />
    </section>
  )
}

function CaseStudyViewer({
  viewer,
  onClose,
  onPrev,
  onNext,
}: {
  viewer: { items: ViewerItem[]; index: number } | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  useEffect(() => {
    if (!viewer) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [viewer, onClose, onPrev, onNext])

  const item = viewer?.items[viewer.index]

  return createPortal(
    <AnimatePresence>
      {viewer && item ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ backgroundColor: '#09090B' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            type="button"
            className="absolute right-5 top-5 rounded-full bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20"
            onClick={onClose}
          >
            Close
          </button>
          <button
            type="button"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 text-2xl text-white hover:bg-white/20 md:left-5"
            onClick={(event) => {
              event.stopPropagation()
              onPrev()
            }}
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            type="button"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 text-2xl text-white hover:bg-white/20 md:right-5"
            onClick={(event) => {
              event.stopPropagation()
              onNext()
            }}
            aria-label="Next image"
          >
            ›
          </button>
          <div
            className="flex max-h-[calc(100dvh-2rem)] w-full max-w-5xl flex-col items-center px-10"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={item.src}
              alt={item.label}
              className="h-auto max-h-[calc(100dvh-8.5rem)] w-auto max-w-full object-contain"
            />
            <p className="mt-4 text-sm text-white/70">
              {viewer.index + 1} / {viewer.items.length}
              {item.meta ? ` · ${item.meta}` : ''}
            </p>
            <p className="mt-1 text-center font-display text-xl font-semibold tracking-tight text-white">{item.label}</p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
