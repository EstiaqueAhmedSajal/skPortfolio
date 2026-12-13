export type ProjectCategory = 'Enterprise ERP' | 'Recruitment' | 'Integration & Mobile';

export interface ProjectCaseStudy {
  readonly overview: string;
  readonly contributions: readonly string[];
  readonly engineeringFocus: readonly string[];
}

export interface Project {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly summary: string;
  readonly category: ProjectCategory;
  readonly featured: boolean;
  readonly stack: readonly string[];
  readonly caseStudy: ProjectCaseStudy;
}
