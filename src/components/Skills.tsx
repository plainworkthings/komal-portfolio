import { designTools, skillHighlights } from '../data'
import { Reveal, SectionHeading } from './Reveal'
import { ToolLogo } from './ToolLogo'

const watermarks = [
  { text: 'Ps', className: 'left-[3%] top-[18%]' },
  { text: 'Ai', className: 'right-[6%] top-[14%]' },
  { text: 'Cd', className: 'left-[8%] bottom-[16%]' },
  { text: 'Fg', className: 'right-[10%] bottom-[22%]' },
  { text: 'Cv', className: 'left-[42%] top-[8%]' },
  { text: 'Jt', className: 'right-[38%] bottom-[8%]' },
]

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {watermarks.map((mark) => (
          <span
            key={mark.text}
            className={`absolute font-display text-7xl font-bold text-ink opacity-[0.06] md:text-8xl ${mark.className}`}
          >
            {mark.text}
          </span>
        ))}
      </div>
      <div className="relative mx-auto max-w-site px-5">
        <SectionHeading
          title="Skills & Tools"
          subtitle="The tools and craft I use across UI/UX, visual design, and motion."
        />
        <Reveal>
          <article className="rounded-3xl border border-zinc-200/70 bg-white/95 p-6 shadow-sm backdrop-blur-sm md:p-8">
            <h3 className="font-display text-3xl font-bold text-ink md:text-4xl">Design</h3>
            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5 md:gap-6">
              {designTools.map((tool, index) => (
                <div key={tool.name} className="text-center">
                  <div
                    className="bob mx-auto flex aspect-square w-full max-w-[7.25rem] items-center justify-center rounded-2xl border border-zinc-100 bg-white p-3 shadow-md transition hover:-translate-y-1 hover:shadow-lg sm:p-4"
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <ToolLogo id={tool.logo} name={tool.name} className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14" />
                  </div>
                  <p className="mt-3 text-xs text-ink sm:text-sm">{tool.name}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {skillHighlights.map((skill) => (
                <span key={skill} className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-brandDark">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
