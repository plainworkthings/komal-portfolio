import { aboutParagraphs, aboutStats } from '../data'
import { Reveal, SectionHeading } from './Reveal'

export function About() {
  return (
    <section id="about" className="border-y border-line bg-wash py-20">
      <div className="mx-auto grid max-w-site gap-6 px-5 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="About"
            title="A visual designer moving into product work"
            className="mb-0 lg:mb-10"
          />
        </div>
        <div className="lg:col-span-7">
          {aboutParagraphs.map((paragraph) => (
            <Reveal key={paragraph}>
              <p className="mb-4 text-base leading-8 text-body">{paragraph}</p>
            </Reveal>
          ))}
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {aboutStats.map((stat) => (
              <div key={stat.label} className="bg-white p-5">
                <p className="font-display text-2xl font-semibold tracking-tight text-ink">
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
