import { webConcepts } from '../data'
import { Reveal, SectionHeading } from './Reveal'

export function WebConcepts() {
  return (
    <section id="web" className="bg-white py-20">
      <div className="mx-auto max-w-site px-5">
        <SectionHeading
          eyebrow="Web & UI"
          title="Website concepts"
          subtitle="Interface work for interior studios and a wellness product."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {webConcepts.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <article className="group">
                <a href={item.href} target="_blank" rel="noreferrer" className="block">
                  <div className="overflow-hidden rounded-2xl border border-line bg-mist">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{item.category}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-body">{item.blurb}</p>
                  <span className="mt-3 inline-flex text-sm font-medium text-accent">View on Behance ↗</span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
