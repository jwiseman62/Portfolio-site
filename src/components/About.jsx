import { skills } from '../data/site.js'

function About() {
  return (
    <section id="about" className="section border-t border-zinc-200 dark:border-zinc-800">
      <div className="container-page grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-3">
          <p className="eyebrow">About</p>
          <h2 className="section-title mt-3">A bit about me</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            <p>
              I earned an AAS in Computer Programming from Lone Star College, where the coursework ran wide-ranging topics in software development
              including web development and system design alongside Python, C++, C# and Java.
            </p>
            <p>
              Most of my recent work is on the web. I build with React and write my own CSS, and I pay attention to the things people notice indirectly. 
              Pages that load fast, layouts that hold up on a phone, and interfaces that still work with a keyboard.
              My degree also covered project management and Agile Scrum, and I used it on this
              site, planning it as four one-week sprints on a Kanban board and shipping a
              working section at the end of each.
            </p>
            <p>
              I'm looking for a junior developer role where I can learn from code review and ship features that people actually use.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold">Skills</h3>
          <dl className="mt-5 space-y-5">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <dt className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-500">
                  {group}
                </dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default About
