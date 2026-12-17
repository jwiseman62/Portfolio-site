function ProjectCard({ project, featured = false }) {
  const { title, summary, tech, image, liveUrl, repoUrl } = project

  return (
    <article
      className={`group flex w-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none dark:hover:border-zinc-700 ${
        featured ? 'md:grid md:grid-cols-2 md:items-stretch' : ''
      }`}
    >
      {/* Screenshot, or a lettered placeholder until you add one */}
      <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 md:aspect-auto md:min-h-64 dark:bg-zinc-800">
        {image ? (
          <img
            src={image}
            alt={`Screenshot of ${title}`}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid size-full place-items-center bg-linear-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900">
            <span className="text-5xl font-extrabold text-zinc-400 dark:text-zinc-600" aria-hidden="true">
              {title.charAt(0)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <h3 className={`font-bold tracking-tight ${featured ? 'text-2xl' : 'text-xl'}`}>
          {title}
        </h3>

        <p className="text-zinc-600 dark:text-zinc-400">{summary}</p>

        <ul className="flex flex-wrap gap-2" aria-label="Built with">
          {tech.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              Visit site
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden="true">
                <path d="M7 17 17 7M17 7H9m8 0v8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          )}
          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
              </svg>
              View code
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
