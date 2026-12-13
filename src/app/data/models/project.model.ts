export type ProjectCategory = 'Full-Stack' | 'Frontend' | 'Backend & APIs' | 'Developer Tooling';

export interface ProjectCaseStudy {
  readonly problem: string;
  readonly architecture: string;
  readonly challenges: readonly string[];
  readonly impact: readonly string[];
}

export interface Project {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly summary: string;
  readonly category: ProjectCategory;
  readonly year: number;
  readonly featured: boolean;
  readonly stack: readonly string[];
  readonly liveUrl?: string;
  readonly repoUrl?: string;
  readonly caseStudy: ProjectCaseStudy;
}
