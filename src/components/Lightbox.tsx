import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import type { Project } from '../data'
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons'

type LightboxProps = {
  project: Project | null
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  onSelect: (index: number) => void
}

export function Lightbox({ project, index, onClose, onPrev, onNext, onSelect }: LightboxProps) {
  useEffect(() => {
    if (!project) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose, onPrev, onNext])

  return createPortal(
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            type="button"
            className="absolute right-5 top-5 rounded-full bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20"
            onClick={onClose}
          >
            <span className="inline-flex items-center gap-1.5">
              <CloseIcon className="h-4 w-4" />
              Close
            </span>
          </button>

          <button
            type="button"
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 text-2xl text-white hover:bg-white/20"
            onClick={(event) => {
              event.stopPropagation()
              onPrev()
            }}
            aria-label="Previous image"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          <button
            type="button"
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 text-2xl text-white hover:bg-white/20"
            onClick={(event) => {
              event.stopPropagation()
              onNext()
            }}
            aria-label="Next image"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>

          <div
            className="flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={project.images[index]}
              alt={`${project.title} preview ${index + 1}`}
              className="h-auto max-h-[62vh] w-auto max-w-full rounded-xl object-contain"
            />
            <p className="mt-4 text-sm text-white/70">
              {index + 1} / {project.images.length}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-white/60">{project.category}</p>
            <h3 className="mt-1 text-center font-display text-2xl text-white">{project.title}</h3>
            <p className="mt-2 max-w-2xl text-center text-sm leading-6 text-white/70">{project.description}</p>
            <div className="mt-3 flex max-w-2xl flex-wrap justify-center gap-2">
              {[...(project.tools ?? []), ...project.tags].map((tag) => (
                <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/80">
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="mt-3 text-sm font-semibold text-white hover:underline"
            >
              <span className="inline-flex items-center gap-1.5">
                View on Behance
                <ArrowUpRightIcon className="h-4 w-4" />
              </span>
            </a>
            {project.images.length > 1 ? (
              <div className="mt-4 flex max-w-full gap-2 overflow-x-auto pb-2">
                {project.images.map((src, imageIndex) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => onSelect(imageIndex)}
                    className="shrink-0"
                    aria-label={`Show image ${imageIndex + 1}`}
                  >
                    <img
                      src={src}
                      alt=""
                      className={`h-14 w-20 rounded-md object-contain bg-black/40 ${
                        imageIndex === index ? 'ring-2 ring-white' : 'opacity-70'
                      }`}
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
