import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { heroStats, profile, roles } from '../data'
import { ToolLogo, type ToolLogoId } from './ToolLogo'

function Typewriter() {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[index]
    const doneTyping = text === current
    const doneDeleting = text === ''
    const delay = deleting ? 40 : doneTyping ? 1400 : 70

    const timer = window.setTimeout(() => {
      if (!deleting && !doneTyping) {
        setText(current.slice(0, text.length + 1))
      } else if (!deleting && doneTyping) {
        setDeleting(true)
      } else if (deleting && !doneDeleting) {
        setText(current.slice(0, text.length - 1))
      } else {
        setDeleting(false)
        setIndex((value) => (value + 1) % roles.length)
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [deleting, index, text])

  return (
    <p className="mt-3 min-h-[1.75rem] text-lg font-semibold text-ink md:text-xl">
      {text}
      <span className="cursor-blink ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 bg-brand" />
    </p>
  )
}

function WordReveal({ text }: { text: string }) {
  return (
    <p className="mt-3 max-w-xl text-base leading-7 text-ink/70">
      {text.split(' ').map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="mr-[0.28em] inline-block"
          initial={{ opacity: 0, filter: 'blur(6px)', y: 8 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ delay: 0.35 + index * 0.04, duration: 0.4 }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  )
}

const tools: { id: ToolLogoId; label: string; className: string }[] = [
  { id: 'figma', label: 'Figma', className: 'left-[38%] top-3 md:left-auto md:right-[34%] md:top-[4%]' },
  { id: 'canva', label: 'Canva', className: 'right-3 top-[18%] md:right-[2%] md:top-[18%]' },
  { id: 'photoshop', label: 'Photoshop', className: 'right-3 top-[46%] md:-right-2 md:top-[44%]' },
  { id: 'illustrator', label: 'Illustrator', className: 'right-4 bottom-[18%] md:right-[8%] md:bottom-[16%]' },
  { id: 'coreldraw', label: 'CorelDRAW', className: 'bottom-3 left-1/2 -translate-x-1/2 md:bottom-[10%] md:left-auto md:right-[22%] md:translate-x-0' },
  { id: 'jitter', label: 'Jitter', className: 'left-3 top-[42%] md:left-[6%] md:top-[22%]' },
]

export function Hero() {
  const [stat, setStat] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStat((value) => (value + 1) % heroStats.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <span className="floaty absolute left-8 top-32 font-display text-4xl text-brand/20">+</span>
        <span className="floaty absolute left-24 top-64 text-3xl text-brand/20">○</span>
        <span className="floaty absolute right-[42%] top-40 text-3xl text-brand/20">✦</span>
        <div className="absolute -left-16 top-40 h-56 w-56 rounded-full bg-soft blur-3xl" />
      </div>

      <div className="relative mx-auto grid min-h-screen max-w-site items-center gap-8 px-5 pb-16 pt-28 md:grid-cols-2">
        <div className="min-w-0">
          <div className="card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-ink/75">
            <span className="pulse-dot h-2 w-2 rounded-full bg-brand" />
            Available for Full-time & Freelance
          </div>
          <p className="mt-8 text-xl text-ink/80">Hello, I&apos;m</p>
          <h1 className="shine mt-1 pb-2 font-display text-6xl font-bold leading-[1.12] md:text-7xl lg:text-8xl">
            Komal
            <br />
            Raghorte
          </h1>
          <Typewriter />
          <WordReveal text="I design clean, consistent visuals and calm, user-focused interfaces for mobile apps, websites, and brand stories." />
          <p className="mt-3 text-sm text-ink/60">📍 {profile.location}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#work"
              className="rounded-lg bg-brand px-7 py-3 font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brandDark"
            >
              View My Work →
            </a>
            <a
              href={profile.behance}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-ink/20 bg-white px-7 py-3 font-semibold text-ink transition hover:-translate-y-0.5 hover:border-brand hover:text-brand"
            >
              Behance Profile
            </a>
          </div>
        </div>

        <div className="relative mx-auto h-[30rem] w-full max-w-md overflow-hidden rounded-[2rem] bg-brand md:h-[34rem] md:max-w-none md:overflow-visible md:rounded-none md:bg-transparent">
          <div className="absolute left-1/2 top-[46%] h-[16.5rem] w-[16.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#3F3F46] to-[#18181B] ring-1 ring-white/15 md:-right-24 md:left-auto md:top-4 md:h-[28rem] md:w-[28rem] md:translate-x-0 md:translate-y-0" />
          <div className="absolute left-1/2 top-[46%] h-[13.2rem] w-[13.2rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 md:-right-12 md:left-auto md:top-14 md:h-[22rem] md:w-[22rem] md:translate-x-0 md:translate-y-0" />
          <div className="spin-slow absolute left-1/2 top-[46%] h-[11.4rem] w-[11.4rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/45 md:-right-6 md:left-auto md:top-[4.75rem] md:h-[19rem] md:w-[19rem] md:translate-x-0 md:translate-y-0" />
          <div
            className="absolute right-4 top-16 hidden h-36 w-36 opacity-30 md:block"
            style={{
              backgroundImage: 'radial-gradient(#fff 1.4px, transparent 1.4px)',
              backgroundSize: '12px 12px',
            }}
          />

          {tools.map((tool) => (
            <div
              key={tool.id}
              className={`bob absolute z-20 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-lg md:h-14 md:w-14 ${tool.className}`}
              title={tool.label}
            >
              <ToolLogo id={tool.id} name={tool.label} className="h-7 w-7 md:h-8 md:w-8" />
            </div>
          ))}

          <div className="absolute bottom-[4.5rem] left-1/2 z-30 w-36 -translate-x-1/2 rounded-2xl bg-white/90 px-3 py-2 text-center shadow-lg backdrop-blur md:bottom-auto md:left-auto md:right-[16%] md:top-[46%] md:w-40 md:translate-x-0 md:px-4 md:py-3">
            <AnimatePresence mode="wait">
              <motion.p
                key={heroStats[stat]}
                className="text-sm font-semibold text-brand"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                {heroStats[stat]}
              </motion.p>
            </AnimatePresence>
          </div>

          <span className="floaty absolute left-3 top-4 z-20 rounded-full bg-white px-3 py-1 text-xs font-medium shadow-md md:left-0 md:top-8">
            🎨 UI/UX
          </span>
          <span className="floaty absolute right-3 top-14 z-20 rounded-full bg-white px-3 py-1 text-xs font-medium shadow-md md:right-4 md:top-1">
            ✦ Visual Design
          </span>
          <span className="floaty absolute bottom-3 left-3 z-20 rounded-full bg-white px-3 py-1 text-xs font-medium shadow-md md:bottom-20 md:left-0">
            📱 Mobile Apps
          </span>

          <div className="absolute inset-x-0 bottom-14 z-10 flex justify-center md:bottom-0 md:left-4 md:right-auto md:block">
            <img
              src={profile.portrait}
              alt="Portrait of Komal Raghorte"
              className="h-[16.5rem] w-[12.4rem] rounded-[1.4rem] object-cover object-top shadow-2xl md:h-[26rem] md:w-[19.5rem] md:rounded-[1.8rem]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
