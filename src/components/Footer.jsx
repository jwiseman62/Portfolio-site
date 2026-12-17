import { profile } from '../data/site.js'

const YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-10 dark:border-zinc-800">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-sm text-zinc-500 sm:flex-row">
        <p>
          © {YEAR} {profile.name}
        </p>
        <p>Built with React, Vite and Tailwind CSS.</p>
      </div>
    </footer>
  )
}

export default Footer
