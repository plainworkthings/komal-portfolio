import { useEffect, useRef, useState } from 'react'
import { aboutParagraphs, aboutStats } from '../data'
import { Reveal, SectionDecor, SectionHeading } from './Reveal'

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        const start = performance.now()
        const duration = 900
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          setShown(Math.round(value * progress))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        observer.disconnect()
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [value])

  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  )
}

export function About() {
  return (
    <section id="about" className="relative py-20">
      <SectionDecor glyphs={['Aa', '✦', '▭']} />
      <div className="relative mx-auto grid max-w-site items-center gap-12 px-5 md:grid-cols-2">
        <div>
          <SectionHeading title="About Me" />
          {aboutParagraphs.map((paragraph) => (
            <Reveal key={paragraph}>
              <p className="mb-4 text-lg leading-relaxed text-ink/80">{paragraph}</p>
            </Reveal>
          ))}
          <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
            {aboutStats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.06}>
                <div className="card h-full rounded-2xl p-3 text-center sm:p-4">
                  <p className="font-display text-2xl font-bold text-brand sm:text-3xl">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] leading-4 text-ink/65 sm:text-xs">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="flex justify-center">
          <div className="relative mx-auto w-72 md:w-80">
            <div className="absolute -bottom-8 -right-10 h-56 w-56 rounded-full bg-brand/90" />
            <figure className="relative rotate-3 bg-white p-4 pb-12 shadow-2xl transition hover:rotate-0 hover:scale-[1.04]">
              <span className="absolute -top-4 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-3 bg-brand/80" />
              <div
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#18181B] text-white"
                role="img"
                aria-label="Komal Raghorte, Graphics and UI/UX designer from Bhandara"
              >
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(231,229,228,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(231,229,228,0.18) 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                  }}
                />
                <div className="absolute inset-x-0 top-0 flex justify-between px-3 pt-2 text-[9px] tracking-[0.18em] text-white/45">
                  <span>0</span>
                  <span>24</span>
                  <span>48</span>
                  <span>72</span>
                  <span>96</span>
                </div>
                <div className="absolute inset-y-0 left-0 flex flex-col justify-between py-8 pl-2 text-[9px] tracking-[0.18em] text-white/45">
                  <span>12</span>
                  <span>36</span>
                  <span>60</span>
                </div>
                <div className="absolute left-6 top-8 h-10 w-10 border-l border-t border-white/35" />
                <div className="absolute bottom-8 right-6 h-10 w-10 border-b border-r border-white/35" />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <p className="font-display text-7xl font-bold leading-none tracking-tight">KR</p>
                  <span className="mt-4 h-px w-16 bg-white/40" />
                  <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-white/75">
                    Graphics & UI/UX
                  </p>
                  <p className="mt-1 text-xs tracking-[0.16em] text-white/55">Bhandara</p>
                </div>
              </div>
              <figcaption className="absolute inset-x-0 bottom-3 text-center font-display text-xl italic text-ink">
                Design with care
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
