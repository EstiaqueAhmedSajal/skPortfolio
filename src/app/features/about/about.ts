import { Component, inject } from '@angular/core';
import { SeoService } from '@core/services/seo';
import { EXPERIENCE_DATA } from '@data/experience.data';
import { PROFILE_DATA } from '@data/profile.data';
import { Badge } from '@shared/ui/badge/badge';

@Component({
  selector: 'app-about',
  imports: [Badge],
  template: `
    <section class="mx-auto max-w-3xl space-y-12">
      <header class="space-y-4">
        <p class="font-mono text-xs uppercase tracking-wider text-accent">About Me</p>
        <h1 class="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {{ profile.fullName }}
        </h1>
        @for (paragraph of profile.bio; track paragraph) {
          <p class="leading-relaxed text-ink-secondary">{{ paragraph }}</p>
        }
      </header>

      <section aria-labelledby="experience-heading" class="space-y-6">
        <h2 id="experience-heading" class="font-display text-2xl font-bold">Experience</h2>
        <div class="space-y-5">
          @for (item of experience; track item.id) {
            <article class="rounded-2xl border border-line bg-card p-6">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h3 class="font-display text-lg font-bold text-ink">
                  {{ item.role }} · {{ item.company }}
                </h3>
                <span class="font-mono text-xs text-ink-muted">{{ item.period }}</span>
              </div>
              <p class="mt-2 text-sm text-ink-secondary">{{ item.summary }}</p>
              <ul class="mt-4 list-disc space-y-1.5 pl-5 text-sm text-ink-secondary">
                @for (achievement of item.achievements; track achievement) {
                  <li>{{ achievement }}</li>
                }
              </ul>
              <div class="mt-4 flex flex-wrap gap-1.5">
                @for (tech of item.stack; track tech) {
                  <app-badge [label]="tech" />
                }
              </div>
            </article>
          }
        </div>
      </section>
    </section>
  `,
})
export class About {
  private readonly seo = inject(SeoService);

  protected readonly profile = PROFILE_DATA;
  protected readonly experience = EXPERIENCE_DATA;

  constructor() {
    this.seo.update({
      title: 'About',
      description: `Learn more about ${PROFILE_DATA.fullName} and career experience.`,
    });
  }
}
