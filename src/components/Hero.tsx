import { heroStats, profile } from '../data'

export function Hero() {
  return (
    <section id="top" className="border-b border-line bg-white">
      <div className="mx-auto grid max-w-site items-center gap-12 px-5 py-16 lg:grid-cols-12 lg:py-24">
        <div className="min-w-0 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-wash px-3 py-1.5 text-xs font-medium text-body">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Available for Full-time & Freelance
          </div>
          <h1 className="mt-6 max-w-xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-6xl">
            Komal Raghorte — Graphics & UI/UX Designer
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-body md:text-lg">
            I design clean, consistent visuals and calm, user-focused interfaces for mobile apps, websites, and brand stories.
          </p>
          <p className="mt-4 text-sm text-muted">Bhandara, India · Currently at Kika Tech</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800"
            >
              Explore Work
            </a>
            <a
              href={profile.behance}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:border-zinc-400"
            >
              Behance
            </a>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl font-semibold tracking-tight text-ink">{stat.value}</dt>
                <dd className="mt-1 text-xs leading-5 text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <figure className="overflow-hidden rounded-2xl border border-line bg-mist">
            <img
              src={profile.portrait}
              alt="Portrait of Komal Raghorte"
              className="aspect-[4/5] w-full object-cover object-[center_20%]"
            />
            <figcaption className="flex items-center justify-between border-t border-line bg-white px-4 py-3 text-sm">
              <span className="font-medium text-ink">Graphics & UI/UX</span>
              <span className="text-muted">Kika Tech</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
