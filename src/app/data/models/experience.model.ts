export interface ExperienceItem {
  readonly id: string;
  readonly role: string;
  readonly company: string;
  readonly location: string;
  readonly period: string;
  readonly summary: string;
  readonly achievements: readonly string[];
  readonly stack: readonly string[];
}

export interface EducationItem {
  readonly id: string;
  readonly degree: string;
  readonly institution: string;
  readonly location: string;
  readonly period: string;
  readonly result?: string;
}
