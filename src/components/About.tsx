import { useEffect, useRef, useState } from 'react'
import { aboutParagraphs, aboutStats, profile } from '../data'
import { FrameIcon, SparkleIcon, TypeIcon } from './Icons'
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
      <SectionDecor
        glyphs={[
          <TypeIcon key="type" className="h-14 w-14 md:h-16 md:w-16" />,
          <SparkleIcon key="spark" className="h-12 w-12 md:h-14 md:w-14" />,
          <FrameIcon key="frame" className="h-14 w-14 md:h-16 md:w-16" />,
        ]}
      />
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
              <img
                src={profile.portrait}
                alt="Komal Raghorte"
                className="aspect-[4/5] w-full object-cover object-[center_28%]"
                width={1024}
                height={1024}
                decoding="async"
              />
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
