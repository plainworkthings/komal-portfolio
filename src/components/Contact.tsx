import { profile } from '../data'
import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section id="contact" className="bg-white py-20">
      <div className="mx-auto max-w-site px-5">
        <Reveal>
          <div className="rounded-3xl bg-zinc-950 px-6 py-12 text-white md:px-12 md:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">Contact</p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Let&apos;s build something thoughtful together
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-zinc-300">
              Available for full-time and freelance work in graphic design and UI/UX. Reach out on LinkedIn or Behance.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-zinc-100"
              >
                LinkedIn
              </a>
              <a
                href={profile.behance}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/50"
              >
                Behance
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
