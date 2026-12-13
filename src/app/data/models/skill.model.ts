export type SkillCategory = 'Frontend' | 'Backend' | 'Database & Cloud' | 'Architecture & UX';

export interface SkillItem {
  readonly name: string;
  readonly category: SkillCategory;
  readonly level: 'Core' | 'Proficient' | 'Familiar';
  readonly context: string;
}
