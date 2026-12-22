import { skillGroups } from '../data'
import { Reveal, SectionDecor, SectionHeading } from './Reveal'

export function Skills() {
  return (
    <section id="skills" className="relative py-20">
      <SectionDecor glyphs={['Ps', 'Ai', 'Fg']} />
      <div className="relative mx-auto max-w-site px-5">
        <SectionHeading
          title="Skills & Tools"
          subtitle="The tools and craft I use across UI/UX, visual design, and motion."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 0.08}>
              <article className="card h-full rounded-3xl p-6">
                <h3 className="font-display text-2xl font-bold">{group.title}</h3>
                <div className="mt-6 grid grid-cols-3 gap-4">
                  {group.tools.map((tool, index) => (
                    <div key={tool.name} className="text-center">
                      <div
                        className="bob mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-sm font-bold text-brand shadow-md ring-1 ring-ink/5"
                        style={{ animationDelay: `${index * 0.15}s` }}
                      >
                        {tool.mark}
                      </div>
                      <p className="mt-2 text-xs text-ink/70">{tool.name}</p>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
