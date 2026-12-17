import { profile } from '../data/site.js'

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Faint grid, fading out toward the bottom. Decoration only;
          the pattern itself is the .hero-grid class in index.css. */}
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />

      <div className="container-page section">
        {profile.available && (
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-600/30 bg-teal-50 px-3 py-1 text-sm font-medium text-teal-800 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300">
            <span className="relative grid size-2 place-items-center">
              <span className="absolute size-2 animate-ping rounded-full bg-teal-500/70" />
              <span className="size-2 rounded-full bg-teal-500" />
            </span>
            Open to new roles
          </p>
        )}

        <h1 className="max-w-4xl text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl">
          {profile.name}
        </h1>

        <p className="mt-3 text-xl font-semibold text-zinc-500 sm:text-2xl lg:text-3xl dark:text-zinc-400">
          {profile.role}
          {profile.location && (
            <span className="text-zinc-400 dark:text-zinc-500"> · {profile.location}</span>
          )}
        </p>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {profile.tagline}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="#projects" className="btn btn-primary">
            View my work
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-ghost">
            Download resume
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn-ghost">
            Email me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
