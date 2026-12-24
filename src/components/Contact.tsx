import { profile } from '../data'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BehanceIcon,
  LinkedInIcon,
  MailIcon,
  SparkleIcon,
} from './Icons'
import { Reveal, SectionDecor, SectionHeading } from './Reveal'

const links = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: MailIcon,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/komal-raghorte-69a35b1a4',
    href: profile.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'Behance',
    value: 'behance.net/komalraghorte',
    href: profile.behance,
    icon: BehanceIcon,
    external: true,
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative py-20">
      <SectionDecor
        glyphs={[
          <MailIcon key="mail" className="h-14 w-14 md:h-16 md:w-16" />,
          <LinkedInIcon key="in" className="h-12 w-12 md:h-14 md:w-14" />,
          <SparkleIcon key="spark" className="h-12 w-12 md:h-14 md:w-14" />,
        ]}
      />
      <div className="relative mx-auto max-w-site px-5">
        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-2">
          <Reveal className="min-w-0">
            <SectionHeading title="Let's Connect" subtitle="Open to full-time roles and freelance design work." />
            <p className="w-full max-w-xl text-lg leading-relaxed text-ink/80">
              I am available for full-time and freelance opportunities in graphic design and UI/UX. If you
              would like to collaborate, email
              me or reach out on LinkedIn or Behance.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-flex rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brandDark"
            >
              Get in Touch
            </a>
          </Reveal>

          <Reveal className="min-w-0">
            <div className="relative min-w-0">
              <div className="absolute -left-6 top-6 h-24 w-24 rounded-full bg-soft blur-2xl" />
              <div className="absolute -right-4 bottom-4 h-28 w-28 rounded-full bg-brand/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-zinc-200/70 bg-white/90 p-6 shadow-card backdrop-blur-sm">
                <h3 className="relative mb-4 font-display text-xl font-bold">Find me online</h3>
                <div className="mt-5 space-y-3">
                  {links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noreferrer' : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition hover:translate-x-1 hover:border-brand"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brandDark text-white shadow-md">
                        <link.icon className={link.label === 'Behance' ? 'h-6 w-6' : 'h-5 w-5'} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand">
                          {link.label}
                        </span>
                        <span className="block break-words text-sm text-ink/75">
                          {link.label === 'Email' ? (
                            <>
                              komalraghorte00@<wbr />
                              gmail.com
                            </>
                          ) : link.label === 'Behance' ? (
                            <>
                              behance.net/
                              <wbr />
                              komalraghorte
                            </>
                          ) : (
                            link.value
                          )}
                        </span>
                      </span>
                      <span className="text-brand">
                        {link.external ? <ArrowUpRightIcon className="h-4 w-4" /> : <ArrowRightIcon className="h-4 w-4" />}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
