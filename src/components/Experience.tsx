import { education, experience } from '../data'
import { Reveal, SectionHeading } from './Reveal'

export function Experience() {
  return (
    <section id="experience" className="bg-white py-20">
      <div className="mx-auto max-w-site px-5">
        <SectionHeading
          eyebrow="Experience"
          title="Roles, study, and certifications"
          subtitle="Where the visual practice and UI/UX training come from."
        />

        <div className="border-t border-line">
          {experience.map((job) => (
            <Reveal key={job.company}>
              <article className="grid gap-4 border-b border-line py-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink">{job.company}</h3>
                  <p className="mt-1 text-sm text-body">{job.role}</p>
                </div>
                <div className="md:col-span-3">
                  <p className="text-sm text-ink">{job.period}</p>
                  <p className="mt-1 text-sm text-muted">{job.meta}</p>
                </div>
                <ul className="space-y-2 text-sm leading-6 text-body md:col-span-5">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Education</p>
          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink">Education & Certifications</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {education.map((item) => (
              <Reveal key={`${item.school}-${item.title}`}>
                <article className="rounded-2xl border border-line bg-white p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">{item.period}</p>
                  <h4 className="mt-2 font-display text-base font-semibold tracking-tight text-ink">{item.title}</h4>
                  <p className="mt-1 text-sm text-body">{item.school}</p>
                  <p className="mt-1 text-sm text-muted">{item.place}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
