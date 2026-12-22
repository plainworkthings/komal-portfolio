import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { navItems } from '../data'

export function Header() {
  const [active, setActive] = useState('top')
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })

  useEffect(() => {
    const ids = navItems.map((item) => item.id)
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 24) {
        setActive('contact')
        return
      }
      const offset = 140
      let current = 'top'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top - offset <= 0) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id: string) => {
    const menuWasOpen = open
    setOpen(false)
    document.body.style.overflow = ''
    window.setTimeout(() => {
      const el = document.getElementById(id)
      if (!el) return
      const top = el.getBoundingClientRect().top + window.scrollY - 96
      window.scrollTo({ top, behavior: 'smooth' })
    }, menuWasOpen ? 280 : 0)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand/10 bg-cream/85 backdrop-blur">
      <div className="mx-auto flex max-w-site items-center justify-between gap-3 px-5 py-3">
        <a
          href="#top"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand font-display text-lg font-bold text-white shadow-md transition hover:-rotate-6 hover:scale-110"
          onClick={(event) => {
            event.preventDefault()
            go('top')
          }}
        >
          KR
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3 py-2 text-sm transition ${
                  isActive ? 'font-semibold text-brand' : 'text-ink/70 hover:text-brand'
                }`}
                onClick={(event) => {
                  event.preventDefault()
                  go(item.id)
                }}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                ) : null}
              </a>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand/30 transition hover:bg-brandDark sm:inline-flex"
            onClick={(event) => {
              event.preventDefault()
              go('contact')
            }}
          >
            Hire Me
          </a>
          <button
            type="button"
            className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-brand/10 bg-white lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="flex w-5 flex-col gap-1.5">
              <span className={`h-0.5 bg-ink transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 bg-ink transition ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 bg-ink transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      <motion.div className="h-0.5 origin-left bg-brand" style={{ scaleX: progress }} />

      <AnimatePresence>
        {open ? (
          <motion.div
            className="border-t border-brand/10 bg-cream/95 px-5 py-4 lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-xl px-3 py-3 text-base ${
                    active === item.id ? 'bg-soft font-semibold text-brand' : 'text-ink/80'
                  }`}
                  onClick={(event) => {
                    event.preventDefault()
                    go(item.id)
                  }}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-2 rounded-full bg-brand px-4 py-3 text-center text-sm font-semibold text-white"
                onClick={(event) => {
                  event.preventDefault()
                  go('contact')
                }}
              >
                Hire Me
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
