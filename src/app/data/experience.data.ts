import { ExperienceItem } from './models/experience.model';

export const EXPERIENCE_DATA: readonly ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Full-Stack Developer',
    company: 'TechCraft Studio',
    location: 'Dhaka / Remote',
    period: '2024 — Present',
    summary:
      'Leading frontend architecture in modern Angular and building scalable Node.js microservices for B2B SaaS products.',
    achievements: [
      'Migrated core customer portal to standalone Angular Signals and lazy-loaded feature slices, cutting initial load time by 38%.',
      'Established a shared semantic design-token system and ESLint/Playwright quality gates across the engineering team.',
      'Architected idempotent REST APIs and PostgreSQL indexing strategies serving 100k+ daily requests.',
    ],
    stack: ['Angular', 'TypeScript', 'NestJS', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'exp-2',
    role: 'Frontend Software Engineer',
    company: 'PixelWave Digital',
    location: 'Dhaka',
    period: '2022 — 2024',
    summary:
      'Built responsive web applications, interactive data dashboards, and reusable component libraries for international clients.',
    achievements: [
      'Delivered 6 production client web applications with 95+ Lighthouse Performance and Accessibility scores.',
      'Partnered directly with UI/UX designers to implement smooth micro-interactions and mobile-first responsive grids.',
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'SCSS', 'Node.js'],
  },
];
