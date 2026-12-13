import { Project } from './models/project.model';

export const PROJECTS_DATA: readonly Project[] = [
  {
    id: 'proj-pulseboard',
    slug: 'pulseboard-analytics',
    title: 'PulseBoard Analytics',
    tagline: 'Real-time operational telemetry & SaaS metrics workspace.',
    summary:
      'A high-throughput analytics platform built with standalone Angular Signals and a Node.js/PostgreSQL ingestion pipeline supporting sub-second dashboard filtering.',
    category: 'Full-Stack',
    year: 2026,
    featured: true,
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Redis'],
    liveUrl: 'https://example.com/pulseboard',
    repoUrl: 'https://github.com/skestiaque/pulseboard',
    caseStudy: {
      problem:
        'Operations teams struggled with sluggish legacy reporting dashboards that froze when filtering tens of thousands of time-series events.',
      architecture:
        'Designed a zoneless Angular frontend with signal-driven filter state, virtualized tables, and server-side aggregated materialized views cached in Redis.',
      challenges: [
        'Eliminated unnecessary chart re-renders during live stream updates using fine-grained computed signals.',
        'Enforced strict API contract validation across frontend and backend via shared TypeScript schemas.',
      ],
      impact: [
        'Cut median dashboard filter interaction latency from 680ms to under 45ms.',
        'Reduced initial JavaScript bundle size by 41% via route lazy loading and @defer blocks.',
      ],
    },
  },
  {
    id: 'proj-meridian-commerce',
    slug: 'meridian-commerce-engine',
    title: 'Meridian Commerce',
    tagline: 'Modular multi-vendor storefront & inventory console.',
    summary:
      'End-to-end e-commerce administration and storefront suite featuring optimistic cart updates, role-based access control, and automated Stripe webhook reconciliation.',
    category: 'Full-Stack',
    year: 2025,
    featured: true,
    stack: ['Angular', 'NestJS', 'PostgreSQL', 'Stripe', 'Docker'],
    liveUrl: 'https://example.com/meridian',
    repoUrl: 'https://github.com/skestiaque/meridian-commerce',
    caseStudy: {
      problem:
        'Growing merchants needed a single unified workspace to manage multi-warehouse inventory without race conditions during flash sales.',
      architecture:
        'Built a feature-sliced Angular workspace paired with a modular NestJS API using transactional row locking and idempotent payment webhooks.',
      challenges: [
        'Implemented optimistic UI updates with deterministic rollback on stock contention.',
        'Built keyboard-accessible data tables and command-palette order lookup for power users.',
      ],
      impact: [
        'Zero oversell incidents across simulated 500 req/s flash-sale load tests.',
        'Improved operator order-fulfillment speed by 32% with keyboard-first workflows.',
      ],
    },
  },
  {
    id: 'proj-tokenforge',
    slug: 'tokenforge-design-system',
    title: 'TokenForge UI',
    tagline: 'Accessible Angular design-token studio & component kit.',
    summary:
      'An interactive design system explorer that previews semantic light/dark color tokens, verifies WCAG AA/AAA contrast ratios live, and exports Tailwind v4 CSS variables.',
    category: 'Frontend',
    year: 2025,
    featured: true,
    stack: ['Angular', 'Tailwind CSS v4', 'CSS Custom Properties', 'Vitest'],
    liveUrl: 'https://example.com/tokenforge',
    repoUrl: 'https://github.com/skestiaque/tokenforge-ui',
    caseStudy: {
      problem:
        'Designers and engineers repeatedly drifted on color contrast and spacing values across multiple Angular apps.',
      architecture:
        'Created a pure-signal token engine backed by CSS Custom Properties with instant live contrast auditing and zero runtime style overhead.',
      challenges: [
        'Ensured every interactive primitive passed automated Axe accessibility and keyboard focus-trap tests.',
        'Crafted fluid, interruptible micro-interactions respecting prefers-reduced-motion.',
      ],
      impact: [
        'Adopted as the baseline token kit for 4 internal web applications.',
        'Achieved 100/100 Lighthouse Accessibility and Best Practices scores.',
      ],
    },
  },
];
