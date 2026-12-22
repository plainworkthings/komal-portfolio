import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { projects, workFilters, type Project } from '../data'
import { Lightbox } from './Lightbox'
import { SectionDecor, SectionHeading } from './Reveal'

function matchesFilter(project: Project, filter: (typeof workFilters)[number]) {
  if (filter === 'All') return true
  if (filter === 'UI/UX') return project.category === 'UI/UX' || project.tags.includes('UI/UX')
  return project.category === filter
}

export function WorkGallery() {
  const [filter, setFilter] = useState<(typeof workFilters)[number]>('All')
  const [active, setActive] = useState<Project | null>(null)
  const [imageIndex, setImageIndex] = useState(0)

  const visible = useMemo(
    () => projects.filter((project) => matchesFilter(project, filter)),
    [filter],
  )

  const openProject = (project: Project) => {
    setActive(project)
    setImageIndex(0)
  }

  const close = () => setActive(null)
  const prev = () => {
    if (!active) return
    setImageIndex((value) => (value - 1 + active.images.length) % active.images.length)
  }
  const next = () => {
    if (!active) return
    setImageIndex((value) => (value + 1) % active.images.length)
  }

  return (
    <section id="work" className="relative py-20">
      <SectionDecor glyphs={['✦', '▭', 'Aa']} />
      <div className="relative mx-auto max-w-site px-5">
        <SectionHeading title="Featured Work" subtitle="Click any project to view it in full." />

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {workFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === item ? 'bg-brand text-white' : 'bg-white text-ink/70 ring-1 ring-brand/10 hover:text-brand'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.button
                layout
                key={project.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="card group overflow-hidden rounded-3xl text-left transition hover:-translate-y-1"
                onClick={() => openProject(project)}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.cover}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand opacity-0 transition group-hover:opacity-100">
                    View ↗
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">{project.category}</p>
                  <h3 className="mt-2 font-display text-xl font-bold">{project.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-body">{project.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-soft px-2.5 py-1 text-[11px] text-brandDark">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex text-sm font-semibold text-brand hover:underline"
                    onClick={(event) => event.stopPropagation()}
                  >
                    Behance ↗
                  </a>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Lightbox
        project={active}
        index={imageIndex}
        onClose={close}
        onPrev={prev}
        onNext={next}
        onSelect={setImageIndex}
      />
    </section>
  )
}
