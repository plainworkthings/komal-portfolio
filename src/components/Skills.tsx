import { skillGroups } from '../data'
import { Reveal, SectionHeading } from './Reveal'
import { ToolLogo, type ToolLogoId } from './ToolLogo'

const tools: { name: string; logo: ToolLogoId }[] = skillGroups.flatMap((group) => [...group.tools])
const capabilities = skillGroups.flatMap((group) => group.skills)

export function Skills() {
  return (
    <section id="skills" className="border-y border-line bg-wash py-20">
      <div className="mx-auto max-w-site px-5">
        <SectionHeading
          eyebrow="Toolkit"
          title="Software and craft"
          subtitle="The four tools used across interface, visual, and motion work."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool, index) => (
            <Reveal key={tool.name} delay={index * 0.04}>
              <article className="rounded-2xl border border-zinc-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-line bg-white">
                  <ToolLogo id={tool.logo} name={tool.name} className="h-9 w-9" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-ink">{tool.name}</h3>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {capabilities.map((skill) => (
            <span key={skill} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-body">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
