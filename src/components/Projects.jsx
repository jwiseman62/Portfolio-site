import { projects } from '../data/site.js'
import ProjectCard from './ProjectCard.jsx'

function Projects() {
  const single = projects.length === 1

  return (
    <section id="projects" className="section border-t border-zinc-200 dark:border-zinc-800">
      <div className="container-page">
        <p className="eyebrow">Work</p>
        <h2 className="section-title mt-3">Projects</h2>
        <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          {single
            ? 'The project I am most proud of right now.'
            : 'A few things I have designed and built.'}
        </p>

        {/* One project gets the wide featured layout.
            Add a second and this becomes a two-column grid automatically. */}
        <ul
          className={
            single
              ? 'mt-10 grid gap-8'
              : 'mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3'
          }
        >
          {projects.map((project) => (
            <li key={project.id} className="flex">
              <ProjectCard project={project} featured={single} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Projects
