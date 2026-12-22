import { skillGroups } from '../data'
import { Reveal, SectionDecor, SectionHeading } from './Reveal'
import { ToolLogo } from './ToolLogo'

export function Skills() {
  return (
    <section id="skills" className="relative py-20">
      <SectionDecor glyphs={['✦', 'Aa', '○']} />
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
                <div className="mt-6 flex flex-wrap gap-4">
                  {group.tools.map((tool, index) => (
                    <div key={tool.name} className="w-[4.75rem] text-center">
                      <div
                        className="bob mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md ring-1 ring-brand/10"
                        style={{ animationDelay: `${index * 0.15}s` }}
                      >
                        <ToolLogo id={tool.logo} name={tool.name} className="h-10 w-10" />
                      </div>
                      <p className="mt-2 text-xs text-ink/70">{tool.name}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-soft px-3 py-1 text-xs font-medium text-brandDark">
                      {skill}
                    </span>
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
