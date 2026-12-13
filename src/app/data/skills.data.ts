import { SkillItem } from './models/skill.model';

export const SKILLS_DATA: readonly SkillItem[] = [
  {
    name: 'Angular (v20+)',
    category: 'Frontend',
    level: 'Core',
    context: 'Standalone, Signals, Zoneless, Signal Forms, Router View Transitions',
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    level: 'Core',
    context: 'Strict typing, discriminated unions, schema-driven contracts',
  },
  {
    name: 'Tailwind CSS v4 & Modern CSS',
    category: 'Frontend',
    level: 'Core',
    context: 'Semantic tokens, Bento grids, fluid typography, compositor animations',
  },
  {
    name: 'RxJS & Reactive Patterns',
    category: 'Frontend',
    level: 'Core',
    context: 'Async streams, Signal interop, cancellation & debounced search',
  },
  {
    name: 'Node.js & NestJS',
    category: 'Backend',
    level: 'Core',
    context: 'Modular REST APIs, auth guards, background workers, webhooks',
  },
  {
    name: 'REST & GraphQL API Design',
    category: 'Backend',
    level: 'Proficient',
    context: 'Idempotency, pagination, rate limiting, OpenAPI documentation',
  },
  {
    name: 'PostgreSQL & Redis',
    category: 'Database & Cloud',
    level: 'Core',
    context: 'Relational schema design, indexing, caching, transactions',
  },
  {
    name: 'Docker & CI/CD (GitHub Actions)',
    category: 'Database & Cloud',
    level: 'Proficient',
    context: 'Automated lint/test pipelines, containerized local parity, Vercel deploys',
  },
  {
    name: 'Design Systems & WCAG AA',
    category: 'Architecture & UX',
    level: 'Core',
    context: 'Keyboard navigation, ARIA patterns, semantic tokens, motion restraint',
  },
  {
    name: 'Vitest & Playwright',
    category: 'Architecture & UX',
    level: 'Proficient',
    context: 'Zoneless unit testing, E2E user flows, automated accessibility checks',
  },
];
