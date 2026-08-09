export const profile = {
  name: "Patrick O'Connor",
  role: 'Backend & Product Engineer',
  tagline:
    'I build reliable products from scratch, with a focus on backend systems, internal tools, and calm technical ownership.',
  location: 'Sydney, Australia — open to freelance, contract, and full-time roles',
  email: 'patrickoconnor19@gmail.com',
  resumeUrl: '/resume.pdf',
  social: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: '',
  },
  availability: 'Available for new projects',
}

export const about = [
  'I’m a software engineer with experience across startup product builds and enterprise systems. I built PitchUp from scratch and previously worked on large-scale engineering and observability work at BT Group.',
  'My strongest area is backend-heavy product work: APIs, integrations, data modelling, operational workflows, and the systems that keep products stable once real users start relying on them.',
  'I work best with founders and teams who want someone that can build carefully, communicate clearly, and take ownership without creating unnecessary complexity.',
]

export const skills = [
  {
    category: 'Backend',
    items: ['Python', 'FastAPI', 'Node.js', 'REST APIs', 'PostgreSQL', 'Supabase'],
  },
  {
    category: 'Frontend',
    items: ['React', 'JavaScript / TypeScript', 'Tailwind CSS'],
  },
  {
    category: 'Cloud & Tooling',
    items: ['AWS', 'Render', 'Docker', 'GitHub Actions'],
  },
  {
    category: 'Observability & Ops',
    items: ['Dynatrace', 'Grafana', 'Monitoring', 'Alerting', 'Operational tooling'],
  },
]

export const projects = [
  {
    title: 'PitchUp',
    description:
      'Built PitchUp from scratch as a sports facility booking platform, covering product architecture, backend systems, quoting, bookings, authentication, scheduling workflows, and ongoing iteration.',
    impact:
      'End-to-end ownership across product and engineering, from concept through to a working platform.',
    tags: ['FastAPI', 'React', 'Supabase', 'PostgreSQL', 'Render'],
    liveUrl: 'https://pitchup.com.au',
    codeUrl: '',
    featured: true,
  },
  {
    title: 'Enterprise Observability Work',
    description:
      'Delivered monitoring, alerting, dashboards, and log visibility improvements across enterprise systems at BT Group, helping reduce blind spots and improve operational visibility.',
    impact:
      'Contributed to 90% monitoring coverage across the target BT Business server estate.',
    tags: ['Dynatrace', 'AWS', 'Python', 'Salesforce'],
    liveUrl: '',
    codeUrl: '',
    featured: true,
  },
  {
    title: 'Operational Data Tooling',
    description:
      'Built Python and AWS-based internal tooling to query APIs, structure operational data, store it in PostgreSQL, and surface insights through dashboards and internal workflows.',
    impact:
      'Improved visibility and reduced manual effort around engineering and operational reporting.',
    tags: ['Python', 'AWS Lambda', 'PostgreSQL', 'Grafana'],
    liveUrl: '',
    codeUrl: '',
    featured: false,
  },
]

export const experience = [
  {
    role: 'Lead Engineer / Founding Engineer',
    company: 'PitchUp',
    period: '2024 — Present',
    location: 'Sydney / Remote',
    bullets: [
      'Built PitchUp from scratch across backend systems, core workflows, and day-to-day product delivery.',
      'Designed and implemented quoting, bookings, authentication, and scheduling capabilities.',
      'Owned technical decisions across architecture, iteration, and product engineering execution.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'BT Group',
    period: '2022 — 2024',
    location: 'United Kingdom',
    bullets: [
      'Improved observability across enterprise systems through Dynatrace dashboards, metrics, and alerting.',
      'Contributed to 90% monitoring coverage across the target BT Business server estate.',
      'Built Python and AWS tooling to process operational data and surface engineering insights through internal dashboards and workflows.',
    ],
  },
]

export const testimonials = []

export const elsewhere = []

export const logistics = {
  timezone: 'AEST / Sydney timezone',
  engagement: ['Freelance', 'Contract', 'Full-time'],
  responseTime: 'Usually replies within 24 hours',
}

export const contact = {
  heading: 'Let’s work together',
  blurb:
    'I’m open to freelance, contract, and full-time software engineering work across backend systems, internal tools, product builds, and reliability-focused projects.',
}
