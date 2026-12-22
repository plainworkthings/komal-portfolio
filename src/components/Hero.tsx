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
    <p className="mt-3 min-h-[1.75rem] text-lg font-medium text-ink/80 md:text-xl">
      {text}
      <span className="cursor-blink ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 bg-brand" />
    </p>
  )
}

function WordReveal({ text }: { text: string }) {
  return (
    <p className="mt-5 max-w-xl text-base leading-7 text-body">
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
  { id: 'figma', label: 'Figma', className: 'right-[28%] top-[2%] md:right-[36%] md:top-[1%]' },
  { id: 'canva', label: 'Canva', className: 'right-[2%] top-[20%] md:right-0 md:top-[18%]' },
  { id: 'photoshop', label: 'Photoshop', className: 'right-[1%] top-[48%] md:-right-1 md:top-[46%]' },
  { id: 'illustrator', label: 'Illustrator', className: 'right-[18%] bottom-[18%] md:right-[20%] md:bottom-[16%]' },
  { id: 'coreldraw', label: 'CorelDRAW', className: 'right-[8%] -bottom-2 md:right-[24%] md:-bottom-1' },
  { id: 'jitter', label: 'Jitter', className: 'left-[1%] top-[30%] md:left-[2%] md:top-[28%]' },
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
    <section id="top" className="relative overflow-hidden pt-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <span className="floaty absolute left-8 top-32 font-display text-4xl text-brand/20">+</span>
        <span className="floaty absolute left-24 top-64 text-3xl text-brand/20">○</span>
        <span className="floaty absolute right-[42%] top-40 text-3xl text-brand/20">✦</span>
        <div className="absolute -left-16 top-40 h-56 w-56 rounded-full bg-soft blur-3xl" />
        <div
          className="absolute bottom-16 left-10 hidden h-28 w-28 opacity-40 md:block"
          style={{
            backgroundImage: 'radial-gradient(#27272A 1.2px, transparent 1.2px)',
            backgroundSize: '12px 12px',
          }}
        />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-site items-center gap-10 px-5 pb-16 lg:grid-cols-2">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3 py-1.5 text-xs font-medium text-ink/75 shadow-sm">
            <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-brand" />
            Available for Full-time & Freelance
          </div>
          <p className="mt-6 text-lg text-ink/70">Hello, I&apos;m</p>
          <h1 className="shine mt-1 font-display text-5xl font-extrabold leading-[1.12] md:text-7xl lg:text-8xl">
            Komal
            <br />
            Raghorte
          </h1>
          <Typewriter />
          <WordReveal text="I design clean, consistent visuals and calm, user-focused interfaces for mobile apps, websites, and brand stories." />
          <p className="mt-4 text-sm font-medium text-ink/60">📍 {profile.location}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brandDark"
            >
              View My Work →
            </a>
            <a
              href={profile.behance}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-brand/15 bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
            >
              Behance Profile
            </a>
          </div>
        </div>

        <div className="relative mx-auto h-[34rem] w-full max-w-xl overflow-hidden md:h-[36rem] md:overflow-visible">
          <div className="absolute -right-10 top-4 h-[20rem] w-[20rem] rounded-full bg-gradient-to-br from-[#3F3F46] to-brandDark md:-right-36 md:h-[30rem] md:w-[30rem]" />
          <div className="absolute -right-4 top-14 h-[16rem] w-[16rem] rounded-full border border-white/25 md:-right-24 md:h-[24rem] md:w-[24rem]" />
          <div className="spin-slow absolute right-2 top-20 h-[14rem] w-[14rem] rounded-full border border-dashed border-white/50 md:-right-16 md:h-[21rem] md:w-[21rem]" />
          <div
            className="absolute right-6 top-24 h-36 w-36 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(#fff 1.4px, transparent 1.4px)',
              backgroundSize: '12px 12px',
            }}
          />

          {tools.map((tool) => (
            <div
              key={tool.id}
              className={`bob absolute z-20 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-lg ${tool.className}`}
              title={tool.label}
            >
              <ToolLogo id={tool.id} name={tool.label} className="h-8 w-8" />
            </div>
          ))}

          <div className="absolute right-[18%] top-[42%] z-20 w-40 rounded-2xl bg-white/85 px-4 py-3 text-center shadow-lg backdrop-blur md:right-[22%]">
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

          <span className="floaty absolute left-2 top-10 z-20 rounded-full bg-white px-3 py-1 text-xs font-medium shadow-md">
            🎨 UI/UX
          </span>
          <span className="floaty absolute right-4 top-2 z-20 rounded-full bg-white px-3 py-1 text-xs font-medium shadow-md">
            ✦ Visual Design
          </span>
          <span className="floaty absolute bottom-24 left-0 z-20 rounded-full bg-white px-3 py-1 text-xs font-medium shadow-md">
            📱 Mobile Apps
          </span>

          <div className="absolute bottom-2 left-4 z-10 w-48 overflow-hidden rounded-[2rem] bg-brand p-2 shadow-2xl md:left-16 md:w-60 md:bg-transparent md:p-0">
            <img
              src={profile.portrait}
              alt="Portrait of Komal Raghorte"
              className="h-60 w-full rounded-[1.6rem] object-cover object-top shadow-xl md:h-80"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
