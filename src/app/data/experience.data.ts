import { ExperienceItem } from './models/experience.model';

export const EXPERIENCE_DATA: readonly ExperienceItem[] = [
  {
    id: 'exp-sara',
    role: 'Software Engineer – Enterprise Systems',
    company: 'SaRa Lifestyle Ltd.',
    location: 'Dhaka, Bangladesh',
    period: 'Feb 2025 — Present',
    summary:
      'Developing enterprise ERP and recruitment applications for merchandising, inventory, material management, approvals, HR, and operations.',
    achievements: [
      'Delivered end-to-end features across Angular UI, typed API contracts, application handlers, services, and Oracle-backed persistence while preserving authorization rules.',
      'Stabilized high-volume list and reporting workflows through parameterized server-side filtering, safe sorting, pagination, request cancellation, and consistent exports.',
      'Improved inventory issue/return controls with source-level quantity tracking, remaining-balance validation, and anomaly states.',
      'Implemented and reviewed event-driven integration contracts with typed payload envelopes and callback handling.',
      'Built reusable, responsive recruitment UI patterns including accessible detail drawers and shared status classification.',
      'Contributed to production delivery with GitHub Actions, PowerShell, IIS deployment/rollback workflows, and health checks.',
      'Designed an Android-first Flutter approval application architecture reusing existing ERP APIs, with JWT session hardening and server-side approval validation.',
    ],
    stack: ['ASP.NET Core', 'Angular', 'Oracle', 'SQL Server', 'GitHub Actions', 'IIS', 'Flutter'],
  },
  {
    id: 'exp-bdjobs-junior',
    role: 'Junior Software Engineer',
    company: 'Bdjobs.com Limited',
    location: 'Dhaka, Bangladesh',
    period: 'Oct 2023 — Feb 2025',
    summary:
      'Developed and maintained high-traffic recruitment products used by job seekers, employers, and internal operations teams.',
    achievements: [
      'Modernized legacy ASP.NET Web Forms modules into maintainable ASP.NET Core services and Angular interfaces.',
      'Designed REST APIs and data-access workflows using SQL Server, Dapper, and EF Core, with JWT-based authentication and role-aware access control.',
      'Created reusable Angular components and responsive administrative workflows for job posting, applicant tracking, and internal operations.',
      'Supported data synchronization between SQL Server workloads and MongoDB-backed read models, and contributed to automated build and deployment workflows.',
    ],
    stack: ['ASP.NET Core', 'Angular', 'SQL Server', 'Dapper', 'EF Core', 'MongoDB', 'JWT'],
  },
  {
    id: 'exp-bdjobs-trainee',
    role: 'Trainee Software Engineer',
    company: 'Bdjobs.com Limited',
    location: 'Dhaka, Bangladesh',
    period: 'May 2023 — Sep 2023',
    summary: 'Built internal web features with ASP.NET Core, Angular, TypeScript, and SQL Server.',
    achievements: [
      'Delivered database schemas, stored procedures, and reusable UI components.',
      'Prototyped event-driven service communication with Apache Kafka and assisted with CI/CD and cloud deployment activities.',
    ],
    stack: ['ASP.NET Core', 'Angular', 'TypeScript', 'SQL Server', 'Apache Kafka'],
  },
];
