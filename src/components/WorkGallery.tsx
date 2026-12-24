import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { projects, workFilters, type Project } from '../data'
import { ArrowUpRightIcon, FrameIcon, SparkleIcon, TypeIcon } from './Icons'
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
      <SectionDecor
        glyphs={[
          <SparkleIcon key="spark" className="h-12 w-12 md:h-14 md:w-14" />,
          <FrameIcon key="frame" className="h-14 w-14 md:h-16 md:w-16" />,
          <TypeIcon key="type" className="h-14 w-14 md:h-16 md:w-16" />,
        ]}
      />
      <div className="relative mx-auto max-w-site px-5">
        <SectionHeading title="Featured Work" subtitle="Click any project to view it in full." />

        <div className="mb-8 flex flex-wrap gap-2">
          {workFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                filter === item
                  ? 'bg-brand text-white'
                  : 'border border-ink/15 bg-white text-ink/80 hover:border-brand hover:text-brand'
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
                whileHover={{ y: -6 }}
                className="card group overflow-hidden rounded-2xl text-left"
                onClick={() => openProject(project)}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.cover}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 right-3 rounded-full bg-ink/70 px-3 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1">
                      View
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">{project.category}</p>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug">{project.title}</h3>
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
