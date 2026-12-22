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
  align = 'left',
}: {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}) {
  const centered = align === 'center'
  return (
    <Reveal className={`mb-8 ${centered ? 'text-center' : 'text-left'}`}>
      <h2 className="font-display text-4xl font-bold text-ink md:text-5xl">{title}</h2>
      <span className={`mt-3 block h-1 w-10 rounded-full bg-brand ${centered ? 'mx-auto' : ''}`} />
      {subtitle ? (
        <p className={`mt-4 max-w-2xl text-body ${centered ? 'mx-auto' : ''}`}>{subtitle}</p>
      ) : null}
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
