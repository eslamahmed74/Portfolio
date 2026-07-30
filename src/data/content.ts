export const person = {
  name: 'Eslam Ahmed',
  shortName: 'EA',
  title: 'Full-Stack Software Engineer',
  eyebrow: 'Software engineer · Egypt',
  tagline:
    'I build digital products that stay fast, reliable, and easy to use — from the interface to the infrastructure.',
  email: 'Islamaboelmaged74@gmail.com',
  phone: '+20 110 371 5580',
  github: 'https://github.com/eslamahmed74',
  linkedin: 'https://www.linkedin.com/in/eslam-ahmed-a74764207/',
  cv: '/Eslam%20Ahmed.pdf',
} as const

export const profile = {
  intro:
    'Backend depth. Product thinking. Frontend craft.',
  paragraphs: [
    'I am a results-oriented software engineer specialising in TypeScript systems with Node.js, NestJS, and Express, backed by strong React and Next.js delivery.',
    'My work spans cloud-native platforms, enterprise integrations, multi-tenant products, and high-concurrency services. I care about the whole system: clean interfaces, thoughtful data models, resilient architecture, and code that teams can keep building on.',
  ],
} as const

export const metrics = [
  {
    value: '100K+',
    label: 'branches supported',
    note: 'High-concurrency architecture',
  },
  {
    value: '03',
    label: 'live web products',
    note: 'From concept to production',
  },
  {
    value: 'Full-stack',
    label: 'end-to-end delivery',
    note: 'Interface, API, cloud',
  },
] as const

export type Project = {
  number: string
  name: string
  category: string
  description: string
  url: string
  displayUrl: string
  image?: string
  visual: 'dawaback' | 'image'
  tags: string[]
  accent: string
}

export const projects: Project[] = [
  {
    number: '01',
    name: 'Dawaback',
    category: 'Healthcare marketplace',
    description:
      'A digital platform built to help pharmacies sell and exchange medicine inventory through one focused marketplace.',
    url: 'https://dawaback.com/',
    displayUrl: 'dawaback.com',
    visual: 'dawaback',
    tags: ['Marketplace', 'Healthcare', 'Web platform'],
    accent: '#c9ff5c',
  },
  {
    number: '02',
    name: 'Khatm',
    category: 'Verified business directory',
    description:
      'A Saudi platform that verifies and showcases establishments genuinely managed by Saudi nationals.',
    url: 'https://www.khatm.sa/',
    displayUrl: 'khatm.sa',
    image: '/projects/khatm.png',
    visual: 'image',
    tags: ['Full-stack', 'RTL experience', 'Business platform'],
    accent: '#49ddd4',
  },
  {
    number: '03',
    name: 'Art Packaging',
    category: 'Industrial digital presence',
    description:
      'A bilingual product-led website for a leading Saudi manufacturer of luxury cardboard and PET packaging.',
    url: 'https://artpackaging.com.sa/en',
    displayUrl: 'artpackaging.com.sa',
    image: '/projects/artpackaging.png',
    visual: 'image',
    tags: ['Corporate website', 'Bilingual', 'Product catalogue'],
    accent: '#d5af4a',
  },
]

export const education = {
  degree: 'B.S. Computer Science',
  school: 'Banha University',
  faculty: 'Faculty of Computer and Artificial Intelligence',
  gpa: '3.26 · Very Good',
  period: '2019 — 2023',
} as const

export const skillGroups = [
  {
    title: 'Core engineering',
    description: 'The tools I reach for to shape reliable products.',
    items: ['TypeScript', 'JavaScript', 'C#', 'Java', 'Node.js', 'NestJS'],
    marker: '01',
  },
  {
    title: 'Product interfaces',
    description: 'Fast, accessible, and search-friendly user experiences.',
    items: ['React', 'React Native', 'Next.js', '.NET', 'Spring Boot', 'Tailwind CSS'],
    marker: '02',
  },
  {
    title: 'Data & infrastructure',
    description: 'From data modelling through repeatable cloud delivery.',
    items: [
      'PostgreSQL',
      'MongoDB',
      'DynamoDB',
      'SQL Server',
      'AWS',
      'Google Cloud',
      'Docker',
      'Kubernetes',
      'GitHub Actions',
    ],
    marker: '03',
  },
  {
    title: 'Architecture',
    description: 'Patterns and principles that keep complexity manageable.',
    items: [
      'System Design',
      'Design Patterns',
      'SOLID',
      'OOP',
      'Algorithms',
      'Data Structures',
      'Automated Testing',
    ],
    marker: '04',
  },
] as const

export type ExperienceProject = {
  name: string
  description: string
  stack?: string
}

export type ExperienceItem = {
  role: string
  company: string
  location: string
  period: string
  summary: string
  highlights: string[]
  projects?: ExperienceProject[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Full-Stack Developer',
    company: 'Anyware Software',
    location: 'On-site',
    period: 'Jul 2025 — Present',
    summary:
      'Building enterprise products and integration infrastructure across hospitality, retail, and multi-tenant SaaS.',
    highlights: [
      'Develop scalable middleware that connects Oracle OHIP services with Oracle Simphony for enterprise hospitality operations.',
      'Architect high-concurrency services for real-time synchronisation and API traffic across 100,000+ distributed branches.',
      'Deliver SEO-focused web apps, mobile experiences, cloud services, and operational tooling across a broad modern stack.',
    ],
    projects: [
      {
        name: "Dunkin' Donuts offline solution",
        description:
          'Resilient middleware for POS continuity, complex item operations, and stock-on-hand management.',
      },
      {
        name: 'Deployment & orchestration server',
        description:
          'Centralised installs, over-the-air updates, and one-click rollback across integration projects.',
      },
      {
        name: 'Online ordering platform',
        description:
          'Scalable web and mobile ordering with real-time menu sync and order-to-kitchen workflows.',
      },
      {
        name: 'Tavi multi-tenant platform',
        description:
          'Metadata-driven SaaS spanning CRM, workflow automation, omnichannel engagement, and zero-knowledge password management.',
        stack:
          '.NET microservices · React 19 · PostgreSQL · Redis · Kafka · gRPC · Docker',
      },
    ],
  },
  {
    role: 'Freelance Developer',
    company: 'BCOIT',
    location: 'Project-based',
    period: 'Freelance',
    summary:
      'Creating full-stack products and digital experiences for clients in Saudi Arabia and the wider region.',
    highlights: [
      'Develop full-stack client work using NestJS, React, and Next.js.',
      'Translate business requirements into responsive, production-ready interfaces and dependable backend services.',
    ],
  },
]

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
] as const
