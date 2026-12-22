import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <Reveal className="mb-10 text-center">
      <h2 className="font-display text-4xl font-bold text-ink md:text-5xl">{title}</h2>
      <span className="mx-auto mt-3 block h-1 w-16 rounded-full bg-brand" />
      {subtitle ? <p className="mx-auto mt-4 max-w-2xl text-ink/65">{subtitle}</p> : null}
    </Reveal>
  )
}

export function SectionDecor({ glyphs }: { glyphs: string[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {glyphs.map((glyph, index) => (
        <span
          key={`${glyph}-${index}`}
          className="absolute font-display text-5xl font-bold text-brand/15 md:text-7xl"
          style={{
            top: `${12 + ((index * 23) % 70)}%`,
            left: `${8 + ((index * 31) % 80)}%`,
          }}
        >
          {glyph}
        </span>
      ))}
    </div>
  )
}
