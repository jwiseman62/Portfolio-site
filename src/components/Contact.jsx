import { profile } from '../data/site.js'

const CARDS = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: (
      <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm1 .5 8 5.5 8-5.5" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    label: 'GitHub',
    value: profile.github.replace(/^https?:\/\//, ''),
    href: profile.github,
    icon: <path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6-1.5 6-6.5a5 5 0 0 0-1.4-3.5 4.7 4.7 0 0 0-.1-3.5s-1.4-.4-4.5 1.7a12.3 12.3 0 0 0-6.2 0C4.8 1.1 3.4 1.5 3.4 1.5a4.7 4.7 0 0 0-.1 3.5A5 5 0 0 0 2 8.5c0 5 3 6.2 6 6.5a3.4 3.4 0 0 0-.9 2.6V21" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/jefferson-wiseman',
    href: profile.linkedin,
    icon: (
      <>
        <path d="M4.5 9.5v9M4.5 5.5v.01M10 18.5v-9m0 2.5a3.5 3.5 0 0 1 7 0v6.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
]

function Contact() {
  return (
    <section
      id="contact"
      className="section border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/40"
    >
      <div className="container-page">
        <p className="eyebrow">Contact</p>
        <h2 className="section-title mt-3">Let's work together</h2>
        <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          I'm open to junior developer roles and freelance work. Email is the fastest way to
          reach me, and I reply within a day.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card) => (
            <li key={card.label} className="min-w-0">
              <a
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="flex h-full items-center gap-4 rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-teal-600/50 hover:bg-teal-50/40 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-teal-400/50 dark:hover:bg-teal-400/5"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5" aria-hidden="true">
                    {card.icon}
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-widest text-zinc-500">
                    {card.label}
                  </span>
                  <span className="block truncate font-medium">{card.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contact
