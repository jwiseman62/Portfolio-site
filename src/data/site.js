// Your site's details in one place. Edit these instead of hunting through the JSX.

export const profile = {
  name: 'Jefferson Wiseman',
  role: 'Full-Stack Developer',
  tagline:
    'I build fast, accessible web and software applications.',
  location: 'Houston, TX',
  available: true, // shows the "Open to work" badge in the hero
  email: 'jefferson.b.wiseman@gmail.com',
  github: 'https://github.com/jwiseman62',
  linkedin: 'https://www.linkedin.com/in/jefferson-wiseman-718332155/',
  resume: 'Jefferson_Wiseman_Job_Resume.pdf', // put the PDF at public/resume.pdf
}

export const skills = {
  Languages: ['JavaScript', 'Python', 'C++', 'C#', 'Java', 'HTML', 'CSS'],
  'Frameworks & Tools': ['React', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'Vite', 'Git', 'GitHub', 'VS Code'],
  Practices: ['Agile Scrum', 'Project management', 'System design'],
}

// One entry per project. Add another object to this array and the layout adapts.
export const projects = [
  {
    id: 1,
    title: 'Tech Help',
    summary:
      'An IT ticketing platform for small businesses and enterprise support teams. Users file a ticket through a guided intake survey, then work the issue with a technician in a built-in messenger thread instead of a back-and-forth email chain.',
    tech: ['React', 'Tailwind CSS', 'FastAPI', 'PostgreSQL'],
    image: 'projects/Screenshot 2026-12-17 at 3.35.23 PM.png',
    liveUrl: 'https://ticket-app-xi-nine.vercel.app/',
    repoUrl: 'https://github.com/jwiseman62/ticket_app',
  },
]
