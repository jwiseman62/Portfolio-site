# Portfolio — Jeff Wiseman

React + Vite + Tailwind CSS v4. Responsive, with a light/dark theme toggle.

**This zip is the complete project.** Do not copy it into another folder — unzip
it and work in it directly.

## Start it up

```bash
cd portfolio-site-jbw
npm install
npm run dev
```

`npm install` takes a minute the first time and creates `node_modules`. Then open
the URL it prints, usually http://localhost:5173.

In VS Code: File → Open Folder → `portfolio-site-jbw`, then Terminal → New
Terminal. It opens in the right place.

### If npm says "Missing script: dev"

You are in the wrong folder. `npm run dev` only works where `package.json` is.
Run `ls` — you should see `package.json`, `index.html`, `src` and `vite.config.js`.

## Edit your content in one file

`src/data/site.js` holds your name, role, tagline, email, links, skills and
projects. You should not need to touch the JSX for normal edits.

Replace these placeholders:

- `email`, `github`, `linkedin` in `profile`
- `liveUrl`, `repoUrl` and `summary` on the Tech Help project
- The two About paragraphs in `src/components/About.jsx`

Put your resume at `public/resume.pdf`. For a project screenshot, save it to
`public/projects/tech-help.webp` and set `image: '/projects/tech-help.webp'`.

## File map

```
package.json           dependencies and the dev/build scripts
index.html             fonts, meta tags, no-flash theme script
vite.config.js         React + Tailwind plugins
public/                files served as-is: resume.pdf, screenshots
src/
  index.css            Tailwind import, theme, .btn/.tag/.section classes
  main.jsx             entry point
  App.jsx              section order
  data/site.js         ALL your content
  components/
    Navbar.jsx         sticky, blurred, hamburger under 768px
    ThemeToggle.jsx    light/dark switch, remembered in localStorage
    Hero.jsx
    About.jsx          bio + skills
    Projects.jsx       featured layout for 1 project, grid for more
    ProjectCard.jsx
    Contact.jsx
    Footer.jsx
```

## Tailwind notes

v4 has **no `tailwind.config.js`**. Everything is configured in `src/index.css`.
Most tutorials online still describe v3 — if one tells you to run
`npx tailwindcss init`, it is out of date.

Tailwind is mobile-first: an unprefixed class applies everywhere, and prefixes
apply from that width up.

| Prefix | Applies from |
| --- | --- |
| (none) | all sizes |
| `sm:` | 640px |
| `md:` | 768px |
| `lg:` | 1024px |

So `grid gap-8 sm:grid-cols-2 lg:grid-cols-3` is one column on phones, two on
tablets, three on desktops.

## Adding a second project

Add another object to the `projects` array in `src/data/site.js`. The section
switches itself from the wide featured card to a responsive grid.

## Deploying

```bash
npm run build
```

Output goes to `dist/`. On Cloudflare Pages, connect the GitHub repo and set the
build command to `npm run build` and the output directory to `dist`.
# Portfolio-site
