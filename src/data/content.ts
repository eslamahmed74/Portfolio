export const person = {
  name: 'Eslam Ahmed',
  shortName: 'EA',
  title: 'Full-Stack Software Engineer',
  eyebrow: 'Software engineer · Egypt',
  tagline:
    'I build scalable, cloud-native applications — from high-concurrency systems serving 100,000+ branches to multi-tenant SaaS microservices.',
  email: 'Islamaboelmaged74@gmail.com',
  phone: '+20 110 371 5580',
  github: 'https://github.com/eslamahmed74',
  linkedin: 'https://www.linkedin.com/in/eslamahmed74/',
  whatsapp: `https://wa.me/201103715580?text=${encodeURIComponent("Hi Eslam, I came across your portfolio and I'd like to talk.")}`,
  cv: '/Eslam_Ahmed.pdf',
} as const

export const profile = {
  intro:
    'Backend depth. Product thinking. Frontend craft.',
  paragraphs: [
    'I am a full-stack software engineer building scalable, cloud-native applications with TypeScript (Node.js, NestJS), C# (.NET), React, and Next.js on AWS, Docker, and Kubernetes.',
    'My work spans high-concurrency systems serving 100,000+ branches, enterprise POS integrations, and multi-tenant SaaS microservices — grounded in system design, data modeling, and automated testing.',
  ],
} as const

export const metrics = [
  {
    value: '100K+',
    label: 'branches supported',
    note: 'High-concurrency architecture',
  },
  {
    value: '05',
    label: 'live products',
    note: 'SaaS, ordering, and web platforms',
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
  /** Public link. Omit for internal / enterprise work. */
  url?: string
  displayUrl?: string
  /** Shown instead of a link when the project has no public URL. */
  status?: string
  image?: string
  visual: 'dawaback' | 'image' | 'system'
  /** Headline + building blocks rendered by the `system` visual. */
  headline?: string
  modules?: string[]
  tags: string[]
  accent: string
}

export const projects: Project[] = [
  {
    number: '01',
    name: 'tavi',
    category: 'Multi-tenant SaaS suite',
    description:
      'A live multi-tenant suite — CRM, Omnichannel inbox (WhatsApp, Instagram, Messenger, email, calls), Service Desk, Vault, and Analytics — built as .NET microservices with database-per-tenant isolation.',
    url: 'https://taviportal.com/',
    displayUrl: 'taviportal.com',
    image: '/projects/tavi.png',
    visual: 'image',
    tags: ['.NET microservices', 'React 19', 'PostgreSQL', 'Redis', 'Kafka', 'gRPC', 'Docker'],
    accent: '#ff7a66',
  },
  {
    number: '02',
    name: 'Online Ordering Platform',
    category: 'Restaurant commerce',
    description:
      'Web and mobile ordering with real-time menu sync and order-to-kitchen workflows, live for customers such as Garnell.',
    url: 'https://www.garnelleg.com/',
    displayUrl: 'garnelleg.com',
    visual: 'system',
    headline: 'From menu to kitchen, in real time.',
    modules: ['Web ordering', 'Mobile app', 'Menu sync', 'Order → kitchen'],
    tags: ['Node.js', 'NestJS', 'React', 'React Native'],
    accent: '#ffb347',
  },
  {
    number: '03',
    name: 'Khatm',
    category: 'Verified business directory',
    description:
      'A Saudi platform showcasing businesses managed and operated by Saudi nationals.',
    url: 'https://www.khatm.sa/',
    displayUrl: 'khatm.sa',
    image: '/projects/khatm.png',
    visual: 'image',
    tags: ['NestJS', 'Next.js', 'RTL experience'],
    accent: '#49ddd4',
  },
  {
    number: '04',
    name: 'Art Packaging',
    category: 'Industrial digital presence',
    description:
      'A bilingual product-led website for a leading Saudi manufacturer of luxury cardboard and PET packaging.',
    url: 'https://artpackaging.com.sa/',
    displayUrl: 'artpackaging.com.sa',
    image: '/projects/artpackaging.png',
    visual: 'image',
    tags: ['React', 'Next.js', 'Bilingual'],
    accent: '#d5af4a',
  },
  {
    number: '05',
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
    title: 'Languages & backend',
    description: 'The tools I reach for to shape reliable services.',
    items: ['TypeScript', 'JavaScript', 'C#', 'Node.js', 'NestJS', 'Express.js', '.NET'],
    marker: '01',
  },
  {
    title: 'Product interfaces',
    description: 'Fast, accessible, and search-friendly user experiences.',
    items: ['React', 'Next.js', 'React Native', 'Tailwind CSS'],
    marker: '02',
  },
  {
    title: 'Data & messaging',
    description: 'Storage and communication for systems that have to scale.',
    items: [
      'PostgreSQL',
      'MongoDB',
      'DynamoDB',
      'SQL Server',
      'Redis',
      'Kafka',
      'gRPC',
    ],
    marker: '03',
  },
  {
    title: 'Cloud & architecture',
    description: 'Repeatable delivery and principles that keep complexity manageable.',
    items: [
      'AWS',
      'Google Cloud',
      'Docker',
      'Kubernetes',
      'GitHub Actions',
      'System Design',
      'Microservices',
      'Design Patterns',
      'SOLID',
      'OOP',
      'Algorithms',
      'Data Structures',
    ],
    marker: '04',
  },
] as const

export type ExperienceProject = {
  name: string
  description: string
  stack?: string
  url?: string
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
      'Building and maintaining scalable, SEO-optimized, high-performance applications with Node.js, NestJS, React, React Native, C#/.NET, DynamoDB, MongoDB, AWS, and Google Cloud.',
    highlights: [
      'Developed scalable middleware services that consume Oracle OHIP, enabling robust integration with Oracle Simphony for enterprise hospitality management.',
      'Architected and scaled high-concurrency systems managing real-time data synchronization and API traffic for 100,000+ distributed branches simultaneously.',
      'Ship across the full stack — web, mobile, cloud services, and the operational tooling that keeps integrations deployed and up to date.',
    ],
    projects: [
      {
        name: "Dunkin' Donuts offline solution & deployment server",
        description:
          'Middleware that keeps POS running offline (item operations, SOH) and a centralised engine automating installs, over-the-air updates, and one-click rollbacks across all integration projects.',
      },
      {
        name: 'Online ordering platform',
        description:
          'Web and mobile ordering with real-time menu sync and order-to-kitchen workflows, live for customers such as Garnell.',
        url: 'https://www.garnelleg.com/',
      },
      {
        name: 'tavi',
        description:
          'Live multi-tenant SaaS suite: CRM, Omnichannel inbox (WhatsApp, Instagram, Messenger, email, calls), Service Desk, Vault, and Analytics, with database-per-tenant isolation.',
        stack:
          '.NET microservices · React 19 · PostgreSQL · Redis · Kafka · gRPC · Docker',
        url: 'https://taviportal.com/',
      },
    ],
  },
  {
    role: 'Backend Engineer',
    company: 'Drixal ERP',
    location: 'Part-time',
    period: 'Oct 2026 — Present',
    summary:
      'Building backend services and APIs for Drixal, a cloud ERP covering accounting, inventory, sales, HR, and POS.',
    highlights: [
      'Build backend services and APIs in C#/.NET on PostgreSQL.',
      'Design relational data models across accounting, inventory, sales, HR, and POS modules.',
      'Optimize queries to keep ERP workloads fast as data grows.',
    ],
  },
  {
    role: 'Freelance Developer',
    company: 'Bcoit Company',
    location: 'Project-based',
    period: 'Freelance',
    summary:
      'Creating full-stack products and digital experiences for clients in Saudi Arabia with NestJS, React.js, and Next.js.',
    highlights: [
      'Develop full-stack client work using NestJS, React.js, and Next.js.',
      'Translate business requirements into responsive, production-ready interfaces and dependable backend services.',
    ],
    projects: [
      {
        name: 'Khatm',
        description:
          'Platform showcasing businesses managed and operated by Saudi nationals.',
        url: 'https://www.khatm.sa/',
      },
      {
        name: 'Art Packaging',
        description:
          'Website for a leading Saudi manufacturer of luxury cardboard and PET packaging.',
        url: 'https://artpackaging.com.sa/',
      },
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
