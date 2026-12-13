import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '@core/services/seo';
import { PROJECTS_DATA } from '@data/projects.data';
import { Badge } from '@shared/ui/badge/badge';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, Badge],
  template: `
    @if (project(); as item) {
      <article class="mx-auto max-w-3xl space-y-10">
        <a
          routerLink="/projects"
          class="inline-flex text-sm font-medium text-ink-secondary hover:text-accent"
        >
          &larr; Back to projects
        </a>

        <header class="space-y-4">
          <div class="flex items-center gap-3">
            <app-badge [label]="item.category" tone="accent" />
            <span class="font-mono text-xs text-ink-muted">{{ item.year }}</span>
          </div>
          <h1 class="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {{ item.title }}
          </h1>
          <p class="text-lg text-ink-secondary">{{ item.tagline }}</p>

          <div class="flex flex-wrap gap-2 pt-2">
            @for (tech of item.stack; track tech) {
              <app-badge [label]="tech" />
            }
          </div>
        </header>

        <section class="space-y-6 rounded-2xl border border-line bg-card p-6 sm:p-8">
          <div>
            <h2 class="font-display text-lg font-bold">Problem</h2>
            <p class="mt-2 leading-relaxed text-ink-secondary">{{ item.caseStudy.problem }}</p>
          </div>

          <div>
            <h2 class="font-display text-lg font-bold">Architecture & Approach</h2>
            <p class="mt-2 leading-relaxed text-ink-secondary">
              {{ item.caseStudy.architecture }}
            </p>
          </div>

          <div>
            <h2 class="font-display text-lg font-bold">Key Technical Challenges</h2>
            <ul class="mt-2 list-disc space-y-1.5 pl-5 text-ink-secondary">
              @for (challenge of item.caseStudy.challenges; track challenge) {
                <li>{{ challenge }}</li>
              }
            </ul>
          </div>

          <div>
            <h2 class="font-display text-lg font-bold">Impact</h2>
            <ul class="mt-2 list-disc space-y-1.5 pl-5 text-ink-secondary">
              @for (metric of item.caseStudy.impact; track metric) {
                <li>{{ metric }}</li>
              }
            </ul>
          </div>
        </section>
      </article>
    } @else {
      <section class="space-y-4 py-12 text-center">
        <h1 class="font-display text-2xl font-bold">Project not found</h1>
        <a routerLink="/projects" class="text-sm font-semibold text-accent hover:text-accent-hover">
          Browse all projects &rarr;
        </a>
      </section>
    }
  `,
})
export class ProjectDetail {
  private readonly seo = inject(SeoService);

  readonly slug = input.required<string>();
  protected readonly project = computed(() =>
    PROJECTS_DATA.find((item) => item.slug === this.slug()),
  );

  constructor() {
    effect(() => {
      const current = this.project();
      if (current) {
        this.seo.update({
          title: current.title,
          description: current.summary,
        });
      }
    });
  }
}
