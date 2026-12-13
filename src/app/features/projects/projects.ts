import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '@core/services/seo';
import { ProjectCategory } from '@data/models/project.model';
import { PROJECTS_DATA } from '@data/projects.data';
import { Badge } from '@shared/ui/badge/badge';

type FilterOption = 'All' | ProjectCategory;

@Component({
  selector: 'app-projects',
  imports: [RouterLink, Badge],
  template: `
    <section class="space-y-8">
      <header class="space-y-3">
        <p class="font-mono text-xs uppercase tracking-wider text-accent">Portfolio Archive</p>
        <h1 class="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Projects</h1>
        <p class="max-w-2xl text-ink-secondary">
          Selected full-stack and frontend engineering case studies built with clean architecture
          and measurable performance outcomes.
        </p>
      </header>

      <div role="tablist" aria-label="Filter projects by category" class="flex flex-wrap gap-2">
        @for (category of categories; track category) {
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="selectedCategory() === category"
            (click)="selectedCategory.set(category)"
            class="rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors"
            [class.border-accent]="selectedCategory() === category"
            [class.bg-accent-soft]="selectedCategory() === category"
            [class.text-accent]="selectedCategory() === category"
            [class.border-line]="selectedCategory() !== category"
            [class.bg-card]="selectedCategory() !== category"
            [class.text-ink-secondary]="selectedCategory() !== category"
          >
            {{ category }}
          </button>
        }
      </div>

      <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        @for (project of filteredProjects(); track project.id) {
          <article
            class="flex flex-col justify-between rounded-2xl border border-line bg-card p-6 transition-colors hover:border-line-strong hover:bg-card-hover"
          >
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <app-badge [label]="project.category" tone="accent" />
                <span class="font-mono text-xs text-ink-muted">{{ project.year }}</span>
              </div>
              <h2 class="font-display text-xl font-bold">
                <a [routerLink]="['/projects', project.slug]" class="hover:text-accent">
                  {{ project.title }}
                </a>
              </h2>
              <p class="text-sm leading-relaxed text-ink-secondary">{{ project.summary }}</p>
            </div>

            <div class="mt-6 space-y-4">
              <div class="flex flex-wrap gap-1.5">
                @for (tech of project.stack; track tech) {
                  <app-badge [label]="tech" />
                }
              </div>
              <a
                [routerLink]="['/projects', project.slug]"
                class="inline-flex text-sm font-semibold text-accent hover:text-accent-hover"
              >
                Read case study &rarr;
              </a>
            </div>
          </article>
        }
      </div>
    </section>
  `,
})
export class Projects {
  private readonly seo = inject(SeoService);

  protected readonly categories: readonly FilterOption[] = ['All', 'Full-Stack', 'Frontend'];
  protected readonly selectedCategory = signal<FilterOption>('All');
  protected readonly filteredProjects = computed(() => {
    const active = this.selectedCategory();
    if (active === 'All') {
      return PROJECTS_DATA;
    }
    return PROJECTS_DATA.filter((project) => project.category === active);
  });

  constructor() {
    this.seo.update({
      title: 'Projects',
      description: 'Case studies and engineering projects by Sk Estiaque.',
    });
  }
}
