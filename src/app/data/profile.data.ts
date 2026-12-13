import { Profile } from './models/profile.model';

export const PROFILE_DATA: Profile = {
  fullName: 'Sk Estiaque',
  role: 'Full-Stack Developer',
  location: 'Dhaka, Bangladesh',
  availability: {
    isAvailable: true,
    statusText: 'Available for impactful roles & select freelance builds',
  },
  headline: 'Building resilient full-stack web products with precision Angular frontends.',
  subheadline:
    'I engineer fast, accessible user interfaces in modern Angular and TypeScript backed by clean, scalable APIs and cloud-native architectures.',
  bio: [
    'I am a Full-Stack Developer focused on crafting maintainable Angular applications and reliable backend services. I care deeply about architecture, performance budgets, and subtle interaction details that make software feel effortless.',
    'From designing component systems and reactive signal-based state to modeling relational databases and APIs, I enjoy owning features end to end—from initial system design to production observability.',
  ],
  email: 'hello@skestiaque.dev',
  resumePath: '/resume/resume.pdf',
  socials: [
    { label: 'GitHub', href: 'https://github.com/skestiaque', handle: '@skestiaque' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/skestiaque', handle: 'in/skestiaque' },
    { label: 'X / Twitter', href: 'https://x.com/skestiaque', handle: '@skestiaque' },
  ],
  highlights: [
    { label: 'Focus', value: 'Angular + Full-Stack' },
    { label: 'Architecture', value: 'Signals · Zoneless · Clean APIs' },
    { label: 'Quality Bar', value: 'WCAG AA · 95+ Lighthouse' },
  ],
};
