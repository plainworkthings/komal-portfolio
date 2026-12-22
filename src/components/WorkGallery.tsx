import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { projects, workFilters, type Project } from '../data'
import { Lightbox } from './Lightbox'
import { SectionHeading } from './Reveal'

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
    <section id="work" className="bg-white py-20">
      <div className="mx-auto max-w-site px-5">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects across product, web, and visual design"
          subtitle="Open any project to inspect the full set of screens."
        />
        <div className="mb-10 flex flex-wrap gap-2">
          {workFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-3.5 py-1.5 text-sm transition ${
                filter === item ? 'bg-ink text-white' : 'border border-line bg-white text-muted hover:text-ink'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-x-6 gap-y-10 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="group"
              >
                <button type="button" className="block w-full text-left" onClick={() => openProject(project)}>
                  <div className="overflow-hidden rounded-2xl border border-line bg-mist">
                    <img
                      src={project.cover}
                      alt={project.title}
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-ink">{project.title}</h3>
                      <p className="mt-1 text-sm text-muted">
                        {project.category} · {project.year}
                      </p>
                    </div>
                    <span className="mt-1 text-sm text-muted transition group-hover:text-ink">View</span>
                  </div>
                </button>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex text-sm font-medium text-accent hover:text-accentDark"
                >
                  Behance ↗
                </a>
              </motion.article>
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
