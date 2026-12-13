import { Project } from './models/project.model';

export const PROJECTS_DATA: readonly Project[] = [
  {
    id: 'proj-erp',
    slug: 'enterprise-erp-modernization',
    title: 'Enterprise ERP Modernization',
    tagline: 'Multi-department ERP workflows, from merchandising to inventory.',
    summary:
      'Enhanced ERP workflows for merchandising, purchase approvals, materials, inventory issue/return, and reporting, with a focus on data integrity and dependable search.',
    category: 'Enterprise ERP',
    featured: true,
    stack: ['ASP.NET Core', 'Angular', 'Oracle', 'RxJS', 'PrimeNG'],
    caseStudy: {
      overview:
        'An enterprise ERP supporting merchandising, purchase approvals, materials, inventory issue/return, reporting, and operational collaboration across multiple departments.',
      contributions: [
        'Enhanced multi-department workflows end to end, from the Angular UI to Oracle-backed persistence.',
        'Introduced reusable request models and frontend data pipelines for debounced server-side search and cancellation-safe loading.',
        'Applied parameterized filtering, deterministic sorting, and consistent exports.',
      ],
      engineeringFocus: [
        'Defensive validation and row-level data integrity rules for transaction-oriented workflows.',
        'Concurrency-aware design and clear exception propagation across system boundaries.',
      ],
    },
  },
  {
    id: 'proj-recruitment',
    slug: 'recruitment-process-platform',
    title: 'Recruitment Process Platform',
    tagline: 'Requisition-to-offer hiring workflows with server-enforced rules.',
    summary:
      'Developed requisition, candidate, interview, offer, and access-control features with reusable UI components and server-enforced workflow rules.',
    category: 'Recruitment',
    featured: true,
    stack: ['ASP.NET Core', 'Angular', 'Oracle', 'JWT', 'IIS'],
    caseStudy: {
      overview:
        'A recruitment platform covering the hiring process across requisitions, candidates, interviews, offers, and access control.',
      contributions: [
        'Developed requisition, candidate, interview, offer, and access-control features.',
        'Built reusable UI components backed by server-enforced workflow rules.',
      ],
      engineeringFocus: [
        'Environment-specific configuration, session validation, and permission management.',
        'Browser compatibility and IIS deployment automation for production readiness.',
      ],
    },
  },
  {
    id: 'proj-integration-mobile',
    slug: 'enterprise-integration-mobile-approval',
    title: 'Enterprise Integration & Mobile Approval Initiative',
    tagline: 'Event-driven ERP integration and a secure Android approval design.',
    summary:
      'Implemented typed event payloads and callback dispatch between ERP and external systems, and designed a secure Android approval experience around existing ERP APIs.',
    category: 'Integration & Mobile',
    featured: true,
    stack: ['Kafka', 'MediatR', 'Flutter', 'FCM', 'JWT'],
    caseStudy: {
      overview:
        'An initiative to connect ERP with external business systems through events, and to bring approvals to Android by reusing existing ERP APIs.',
      contributions: [
        'Implemented typed event payloads and callback-dispatch flows for reliable integration without exposing internal data structures.',
        'Designed a secure Android approval experience around existing ERP APIs.',
      ],
      engineeringFocus: [
        'Approval-state validation and token lifecycle.',
        'Notification delivery and auditable rejection handling.',
      ],
    },
  },
];
