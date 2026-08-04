// ---------------------------------------------------------------------------
// All editable site content lives here. Swap the placeholders below with
// your real details — nothing elsewhere in src/ needs to change.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Paddy O’Connor',
  role: 'Full-Stack Software Engineer',
  tagline: 'Backend-leaning full-stack engineer who ships reliable APIs and clean, maintainable systems.',
  location: 'Remote — open to contract & full-time',
  email: 'patrickoconnor19@gmail.com',
  resumeUrl: '/resume.pdf', // TODO: drop your real PDF at public/resume.pdf — see README
  social: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: '',
  },
  availability: 'Available for new projects',
}

export const about = [
  'I’m a software engineer who enjoys the full stack but gravitates toward the backend — designing APIs, modeling data, and making systems that stay boring in production because the hard problems got solved up front.',
  'I care about code that’s easy for the next person (often future me) to change safely: clear boundaries, tests that catch real regressions, and just enough abstraction to be useful.',
  'Recently I’ve been working with TypeScript/Node and Python on the backend, React on the front, and Postgres for storage — deployed on standard cloud infra with CI/CD I actually trust.',
]

export const skills = [
  {
    category: 'Languages',
    items: ['TypeScript / JavaScript', 'Python', 'SQL', 'Go'],
  },
  {
    category: 'Backend',
    items: ['Node.js (Express/Fastify)', 'REST & GraphQL APIs', 'PostgreSQL', 'Redis', 'Message queues (SQS/RabbitMQ)'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'State management (Zustand/Redux)'],
  },
  {
    category: 'Infra & Tooling',
    items: ['Docker', 'AWS (EC2, S3, Lambda, RDS)', 'CI/CD (GitHub Actions)', 'Terraform basics'],
  },
  {
    category: 'Practices',
    items: ['Test-driven development', 'Code review', 'System design', 'Agile/Scrum'],
  },
]

export const projects = [
  {
    title: 'Status Monitor',
    description:
      'A self-hosted uptime monitor: BullMQ schedules per-endpoint health checks, Postgres stores response-time history, and status transitions trigger alerts and a public status page — built to show job scheduling and time-series data modeling, not just CRUD.',
    impact: 'TODO once deployed — e.g. "Monitoring N endpoints with zero missed incidents since launch."',
    tags: ['Node.js', 'PostgreSQL', 'Redis', 'BullMQ', 'React'],
    liveUrl: '', // TODO: deploy (see status-monitor/README.md) and link the public status page here
    codeUrl: 'https://github.com/yourusername/paddy-dev/tree/main/status-monitor',
    featured: true,
  },
  {
    title: 'Project Two — Replace with a real project name',
    description:
      'What you built, the stack, and why it mattered. Focus on decisions you made and trade-offs you navigated, not just a feature list.',
    impact: 'Replace with the outcome — a metric, a launch, or a concrete "before vs after."',
    tags: ['React', 'TypeScript', 'GraphQL'],
    liveUrl: '',
    codeUrl: 'https://github.com/yourusername/project-two',
    featured: true,
  },
  {
    title: 'Project Three — Replace with a real project name',
    description:
      'A smaller or side project — open source contribution, CLI tool, automation script — that shows range or initiative.',
    impact: '',
    tags: ['Python', 'CLI'],
    liveUrl: '',
    codeUrl: 'https://github.com/yourusername/project-three',
    featured: false,
  },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Company Name',
    period: '2023 — Present',
    location: 'Remote',
    bullets: [
      'Replace with a concrete accomplishment, ideally with a number (e.g. "Reduced API p95 latency by 40% by adding read replicas and query caching").',
      'What you owned end-to-end — a service, a migration, a feature area.',
      'A cross-team or leadership moment: mentoring, incident response, design docs that shipped.',
    ],
  },
  {
    role: 'Software Engineer / Prior Title',
    company: 'Previous Company',
    period: '2021 — 2023',
    location: 'Remote / On-site',
    bullets: [
      'What you built or fixed, and why it mattered to the business.',
      'Any tech you introduced or process you improved.',
    ],
  },
]

export const education = {
  degree: 'B.S. Computer Science — Replace with your degree/school',
  school: 'University Name',
  period: '2017 — 2021',
}

export const testimonials = [
  {
    quote:
      'Replace with a real line from a manager, client, or teammate — ideally about impact or how you work, not just "great engineer."',
    name: 'Full Name',
    role: 'Their Role, Company',
  },
  {
    quote:
      'A second quote from a different working relationship (e.g. a client if the first is a manager) shows range.',
    name: 'Full Name',
    role: 'Their Role, Company',
  },
]

export const elsewhere = [
  // Optional: writing, talks, or notable open-source contributions.
  // Delete entries you don't have; this list is skipped if empty.
  { label: 'Writing', url: '' }, // e.g. a blog or dev.to profile
  { label: 'Notable OSS contribution', url: '' }, // e.g. a merged PR to a project people know
]

export const logistics = {
  timezone: 'GMT — flexible overlap with US & EU hours',
  engagement: ['Contract (hourly)', 'Contract (fixed-scope)', 'Full-time'],
  responseTime: 'Usually replies within 24 hours',
}

export const contact = {
  heading: 'Let’s work together',
  blurb:
    'I’m actively looking for remote or contract software engineering work. If you have a role or project that could use a backend-leaning full-stack engineer, I’d love to hear about it.',
}
