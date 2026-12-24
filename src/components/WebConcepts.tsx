import { webConcepts } from '../data'
import { ArrowRightIcon, BracesIcon, CodeIcon, FrameIcon } from './Icons'
import { Reveal, SectionDecor, SectionHeading } from './Reveal'

export function WebConcepts() {
  return (
    <section id="web" className="relative py-20">
      <SectionDecor
        glyphs={[
          <CodeIcon key="code" className="h-14 w-14 md:h-16 md:w-16" />,
          <BracesIcon key="braces" className="h-12 w-12 md:h-14 md:w-14" />,
          <FrameIcon key="frame" className="h-14 w-14 md:h-16 md:w-16" />,
        ]}
      />
      <div className="relative mx-auto max-w-site px-5">
        <SectionHeading
          title="Web & UI Concepts"
          subtitle="Website concepts designed in Figma, from interior studios to wellness products."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {webConcepts.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <article className="card group overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center gap-2 border-b border-brand/10 bg-white px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-stone-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                  <span className="ml-2 truncate rounded-full bg-soft px-3 py-1 text-[11px] text-ink/60">
                    {item.url}
                  </span>
                  <span className="ml-auto rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {item.status}
                  </span>
                </div>
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">{item.category}</p>
                  <h3 className="mt-2 font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-body">{item.blurb}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.chips.map((chip) => (
                      <span key={chip} className="rounded-full bg-soft px-2.5 py-1 text-[11px] font-medium text-brandDark">
                        {chip}
                      </span>
                    ))}
                  </div>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex text-sm font-semibold text-brand hover:underline"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      View project
                      <ArrowRightIcon className="h-4 w-4" />
                    </span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
