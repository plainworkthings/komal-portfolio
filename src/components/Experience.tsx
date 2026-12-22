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

        <div className="mx-auto max-w-3xl border-l-2 border-brand/20 pl-8">
          {experience.map((job, index) => (
            <Reveal key={job.company} delay={index * 0.08} className="relative mb-8">
              <span
                className={`absolute -left-[2.6rem] top-6 h-4 w-4 rounded-full border-4 border-cream ${
                  job.current ? 'bg-brand' : 'bg-brand/40'
                }`}
              />
              <article className="card rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-bold">{job.role}</h3>
                    <p className="font-medium text-brand">{job.company}</p>
                    <p className="mt-1 text-sm text-ink/55">{job.meta}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      job.current ? 'bg-brand text-white' : 'bg-soft text-brandDark'
                    }`}
                  >
                    {job.period}
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-ink/75">
                  {job.points.map((point) => (
                    <li key={point}>✦ {point}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-14 max-w-3xl">
          <h3 className="mb-6 text-center font-display text-3xl font-bold">Education & Certifications</h3>
        </Reveal>
        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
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
