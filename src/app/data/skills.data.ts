import { SkillGroup } from './models/skill.model';

export const SKILLS_DATA: readonly SkillGroup[] = [
  { category: 'Languages', items: ['C#', 'SQL', 'TypeScript', 'JavaScript', 'Dart'] },
  {
    category: 'Backend',
    items: [
      'ASP.NET Core',
      '.NET Framework',
      'REST APIs',
      'MediatR',
      'EF Core',
      'Dapper',
      'JWT',
      'SignalR',
    ],
  },
  {
    category: 'Frontend & Mobile',
    items: ['Angular', 'RxJS', 'PrimeNG', 'Bootstrap', 'HTML5', 'SCSS/CSS3', 'Flutter'],
  },
  {
    category: 'Data',
    items: [
      'Oracle',
      'Microsoft SQL Server',
      'MongoDB',
      'Stored Procedures',
      'Query Optimization',
      'Data Integrity',
    ],
  },
  {
    category: 'Architecture',
    items: [
      'Layered/Clean Architecture',
      'SOLID',
      'CQRS',
      'Design Patterns',
      'Event-Driven Integration',
    ],
  },
  {
    category: 'DevOps & Tools',
    items: [
      'GitHub Actions',
      'Azure DevOps',
      'IIS',
      'PowerShell',
      'Git',
      'Postman',
      'Visual Studio',
      'VS Code',
    ],
  },
];
