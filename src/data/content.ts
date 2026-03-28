export const person = {
  name: 'Eslam Ahmed',
  title: 'Software Engineer',
  tagline:
    'TypeScript-focused full-stack engineer building scalable, cloud-native systems.',
  email: 'Islamaboelmaged74@gmail.com',
  phone: '+20 110 371 5580',
  /** Replace with your real profile URLs */
  github: 'https://github.com/',
  linkedin: 'https://linkedin.com/in/',
} as const

export const profile = {
  paragraphs: [
    'Results-oriented software engineer with expertise in TypeScript-based backends using Node.js, NestJS, and Express.js, complemented by solid frontend experience in React.js and Next.js.',
    'I design and deliver scalable, cloud-native solutions on AWS, with strong foundations in system design, database modeling (SQL & NoSQL), design patterns, and automated testing. I focus on robust architectures, performance, and maintainable code aligned with business goals.',
  ],
} as const

export const education = {
  degree: 'B.S. Computer Science',
  school: 'Banha University, Faculty of Computer and Artificial Intelligence',
  gpa: '3.26 — Very Good',
  period: '2019 — 2023',
} as const

export const skillGroups = [
  {
    title: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Java'],
  },
  {
    title: 'Frameworks & libraries',
    items: [
      'Node.js',
      'NestJS',
      'Next.js',
      'React',
      'Spring Boot',
      'Tailwind CSS',
    ],
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'DynamoDB', 'SQL Server'],
  },
  {
    title: 'DevOps',
    items: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions'],
  },
  {
    title: 'Concepts',
    items: [
      'Algorithms & data structures',
      'OOP',
      'SOLID',
      'Design patterns',
      'System design',
    ],
  },
] as const

export type ExperienceItem = {
  role: string
  company: string
  location: string
  period: string
  highlights: string[]
  projects?: { name: string; description: string }[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Full-Stack Developer',
    company: 'Anyware Software',
    location: 'On-site',
    period: 'Jul 2025 — Present',
    highlights: [
      'Build and maintain scalable, SEO-optimized, high-performance applications with Node.js, NestJS, React, React Native, Spring Boot, C# class libraries, DynamoDB, MongoDB, AWS, and Google Cloud.',
      'Developed middleware services consuming Oracle OHIP for integration with Oracle Simphony in enterprise hospitality.',
      'Architected high-concurrency systems for real-time data sync and API traffic across 1,000+ distributed branches.',
    ],
    projects: [
      {
        name: "Dunkin' Donuts offline solution",
        description:
          'Middleware for POS continuity, complex item operations, and stock on hand.',
      },
      {
        name: 'Deployment & orchestration server',
        description:
          'Centralized engine for installs, OTA updates, and one-click rollbacks across integration projects.',
      },
      {
        name: 'Online ordering platform',
        description:
          'Web and mobile with real-time menu sync and order-to-kitchen workflows.',
      },
      {
        name: 'Enterprise call center',
        description:
          'High-volume customer ops, order entry, and real-time issue resolution for restaurant chains.',
      },
    ],
  },
  {
    role: 'Freelance Developer',
    company: 'Bcoit Company',
    location: 'Remote',
    period: 'Project-based',
    highlights: [
      'NestJS, React.js, and Next.js for client products and marketing sites.',
    ],
    projects: [
      {
        name: 'Khatm',
        description:
          'Platform showcasing businesses actively managed and operated by Saudi nationals.',
      },
      {
        name: 'Artpackaging',
        description:
          'Digital presence for a Saudi industrial manufacturer of luxury cardboard and PET packaging in the Middle East.',
      },
    ],
  },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const
