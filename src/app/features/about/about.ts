import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { SeoService } from '@core/services/seo';
import { EDUCATION_DATA } from '@data/education.data';
import { EXPERIENCE_DATA } from '@data/experience.data';
import { PROFILE_DATA } from '@data/profile.data';
import { Badge } from '@shared/ui/badge/badge';

@Component({
  selector: 'app-about',
  imports: [Badge, NgOptimizedImage],
  template: `
    <section class="mx-auto max-w-3xl space-y-10 sm:space-y-12">
      <header class="space-y-4">
        <div class="flex flex-col gap-5 sm:flex-row sm:items-center">
          <img
            [ngSrc]="profile.photo.src"
            [width]="profile.photo.width"
            [height]="profile.photo.height"
            [alt]="profile.photo.alt"
            priority
            class="h-28 w-28 shrink-0 rounded-2xl border border-line object-cover object-top"
          />
          <div class="space-y-2">
            <p class="font-mono text-xs uppercase tracking-wider text-accent">About Me</p>
            <h1 class="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {{ profile.fullName }}
            </h1>
            <p class="text-ink-secondary">{{ profile.role }} · {{ profile.location }}</p>
          </div>
        </div>
        @for (paragraph of profile.bio; track paragraph) {
          <p class="leading-relaxed text-ink-secondary">{{ paragraph }}</p>
        }
        <a
          [href]="profile.resumePath"
          download="Sk-Estiaque-Ahmed-Sajal-CV.pdf"
          class="inline-flex min-h-11 items-center rounded-xl border border-line bg-card px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-card-hover"
        >
          Download Resume
        </a>
      </header>

      <section aria-labelledby="experience-heading" class="space-y-6">
        <h2 id="experience-heading" class="font-display text-2xl font-bold">Experience</h2>
        <div class="space-y-5">
          @for (item of experience; track item.id) {
            <article class="rounded-2xl border border-line bg-card p-5 sm:p-6">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h3 class="font-display text-lg font-bold text-ink">
                  {{ item.role }} · {{ item.company }}
                </h3>
                <span class="font-mono text-xs text-ink-muted">{{ item.period }}</span>
              </div>
              <p class="mt-1 text-xs text-ink-muted">{{ item.location }}</p>
              <p class="mt-3 text-sm text-ink-secondary">{{ item.summary }}</p>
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

      <section aria-labelledby="education-heading" class="space-y-6">
        <h2 id="education-heading" class="font-display text-2xl font-bold">Education</h2>
        <div class="space-y-5">
          @for (item of education; track item.id) {
            <article class="rounded-2xl border border-line bg-card p-5 sm:p-6">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h3 class="font-display text-lg font-bold text-ink">{{ item.degree }}</h3>
                <span class="font-mono text-xs text-ink-muted">{{ item.period }}</span>
              </div>
              <p class="mt-2 text-sm text-ink-secondary">{{ item.institution }}</p>
              <p class="mt-1 text-xs text-ink-muted">{{ item.location }}</p>
              @if (item.result) {
                <p class="mt-3 text-sm font-medium text-ink">{{ item.result }}</p>
              }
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
  protected readonly education = EDUCATION_DATA;

  constructor() {
    this.seo.update({
      title: 'About',
      description: `Learn more about ${PROFILE_DATA.fullName} — career experience and education.`,
    });
  }
}
