import { education, experience } from '../data'
import { Reveal, SectionDecor, SectionHeading } from './Reveal'

export function Experience() {
  return (
    <section id="experience" className="relative py-20">
      <SectionDecor glyphs={['✦', 'Aa', '●']} />
      <div className="relative mx-auto max-w-site px-5">
        <SectionHeading
          title="Experience & Education"
          subtitle="Where I have worked, studied, and built my design practice."
        />

        <div className="border-l-2 border-brand/20 pl-6 md:pl-8">
          {experience.map((job, index) => (
            <Reveal key={job.company} delay={index * 0.08} className="relative mb-8">
              <span
                className={`absolute -left-[1.95rem] top-6 h-3.5 w-3.5 rounded-full border-4 border-cream md:-left-[2.45rem] ${
                  job.current ? 'bg-brand' : 'bg-brand/40'
                }`}
              />
              <article className="card rounded-2xl p-5 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-bold">{job.role}</h3>
                    <p className="font-medium text-brand">{job.company}</p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className={`text-sm font-semibold ${job.current ? 'text-brand' : 'text-ink/70'}`}>{job.period}</p>
                    <p className="mt-1 text-sm text-ink/55">{job.meta}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-body">
                  {job.points.map((point) => (
                    <li key={point}>✦ {point}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <h3 className="mb-6 font-display text-3xl font-bold">Education & Certifications</h3>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={`${item.school}-${item.title}`} delay={index * 0.05}>
              <article className="card h-full rounded-2xl p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">{item.period}</p>
                <h4 className="mt-2 font-display text-xl font-bold">{item.title}</h4>
                <p className="mt-1 text-sm text-ink/70">{item.school}</p>
                <p className="mt-1 text-sm text-ink/50">{item.place}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
