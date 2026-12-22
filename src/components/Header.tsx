import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { navItems } from '../data'

export function Header() {
  const [active, setActive] = useState('work')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const ids = ['top', ...navItems.map((item) => item.id)]
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 24) {
        setActive('contact')
        return
      }
      const offset = 120
      let current = 'work'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top - offset <= 0) current = id === 'top' ? 'work' : id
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
      const top = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }, menuWasOpen ? 220 : 0)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between gap-4 px-5">
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-tight text-ink"
          onClick={(event) => {
            event.preventDefault()
            go('top')
          }}
        >
          Komal Raghorte
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`text-sm transition ${
                active === item.id ? 'font-medium text-ink' : 'text-muted hover:text-ink'
              }`}
              onClick={(event) => {
                event.preventDefault()
                go(item.id)
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="inline-flex rounded-full bg-ink px-3 py-2 text-sm font-medium text-white transition hover:bg-zinc-900 sm:px-4"
            onClick={(event) => {
              event.preventDefault()
              go('contact')
            }}
          >
            Let&apos;s Talk
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="flex w-4 flex-col gap-1.5">
              <span className={`h-px bg-ink transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-px bg-ink transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="border-t border-line bg-white px-5 py-4 lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`border-b border-line py-3 text-base ${
                    active === item.id ? 'font-medium text-ink' : 'text-body'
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
                className="mt-4 rounded-full bg-ink px-4 py-3 text-center text-sm font-medium text-white"
                onClick={(event) => {
                  event.preventDefault()
                  go('contact')
                }}
              >
                Let&apos;s Talk
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
