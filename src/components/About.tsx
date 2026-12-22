import { useEffect, useRef, useState } from 'react'
import { aboutParagraphs, aboutStats, profile } from '../data'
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
      <div className="relative mx-auto max-w-site px-5">
        <SectionHeading title="About Me" subtitle="Graphics Designer and UI/UX Designer from Bhandara, India." />
        <div className="grid min-w-0 items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            {aboutParagraphs.map((paragraph) => (
              <Reveal key={paragraph}>
                <p className="mb-4 leading-8 text-ink/75">{paragraph}</p>
              </Reveal>
            ))}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {aboutStats.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 0.06}>
                  <div className="card rounded-2xl p-5">
                    <p className="font-display text-3xl font-bold text-brand">
                      <CountUp value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 text-sm text-ink/65">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="flex justify-center">
            <div className="relative">
              <div className="absolute -right-8 top-10 h-48 w-48 rounded-full bg-brand/80" />
              <figure className="relative rotate-3 rounded-sm bg-white p-3 pb-12 shadow-xl transition hover:rotate-0">
                <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rounded-sm bg-brand/80" />
                <img
                  src={profile.portrait}
                  alt="Komal Raghorte"
                  className="aspect-[4/5] w-64 object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-3 text-center font-display text-sm italic text-ink/70">
                  Design with care
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
