import { useEffect, useState } from 'react'
import { profile } from '../data/site.js'
import ThemeToggle from './ThemeToggle.jsx'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  // Close the mobile menu on Escape, and when the screen grows to desktop size
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const desktop = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => e.matches && setOpen(false)

    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onChange)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onChange)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="text-base font-extrabold tracking-tight sm:text-lg">
          {profile.name}
        </a>

        <div className="flex items-center gap-1">
          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary ml-1 hidden px-4 py-2 md:inline-flex"
          >
            Resume
          </a>

          {/* Hamburger: phones and small tablets only */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-10 place-items-center rounded-lg text-zinc-700 transition-colors hover:bg-zinc-100 md:hidden dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span
                className={`absolute left-0 block h-0.5 w-6 bg-current transition-transform duration-300 ${
                  open ? 'top-1/2 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-0.5 w-6 -translate-y-1/2 bg-current transition-opacity duration-200 ${
                  open ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-6 bg-current transition-transform duration-300 ${
                  open ? 'top-1/2 -rotate-45' : 'bottom-0'
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown. inert keeps the links out of tab order while closed. */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`overflow-hidden border-zinc-200 transition-all duration-300 md:hidden dark:border-zinc-800 ${
          open ? 'max-h-80 border-t' : 'max-h-0'
        }`}
      >
        <ul className="container-page flex flex-col gap-1 py-3">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full"
            >
              Download resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Navbar
