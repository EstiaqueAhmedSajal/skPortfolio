import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '@core/services/seo';
import { EXPERIENCE_DATA } from '@data/experience.data';
import { PROFILE_DATA } from '@data/profile.data';
import { PROJECTS_DATA } from '@data/projects.data';
import { SKILLS_DATA } from '@data/skills.data';
import { Badge } from '@shared/ui/badge/badge';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Badge, NgOptimizedImage],
  template: `
    <section
      class="animate-fade-up flex flex-col gap-6 pb-12 sm:gap-8 sm:pb-16 lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-12"
    >
      <img
        [ngSrc]="profile.photo.src"
        [width]="profile.photo.width"
        [height]="profile.photo.height"
        [alt]="profile.photo.alt"
        priority
        class="h-auto w-28 shrink-0 rounded-2xl border border-line sm:w-48 lg:w-80"
      />
      <div class="space-y-6">
        @if (profile.availability.isAvailable) {
          <div
            class="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-medium text-ink-secondary"
          >
            <span class="h-2 w-2 rounded-full bg-accent" aria-hidden="true"></span>
            <span>{{ profile.availability.statusText }}</span>
          </div>
        }

        <h1
          class="max-w-4xl font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl"
        >
          {{ profile.headline }}
        </h1>

        <p class="max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          {{ profile.subheadline }}
        </p>

        <div class="grid grid-cols-2 gap-3 pt-2 sm:flex sm:flex-wrap sm:items-center">
          <a
            routerLink="/projects"
            class="inline-flex min-h-11 items-center justify-center rounded-xl bg-accent px-3 text-center sm:px-5 py-2.5 text-sm font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
          >
            Explore Projects
          </a>
          <a
            routerLink="/contact"
            class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line bg-card px-3 text-center sm:px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-card-hover"
          >
            Get in Touch
          </a>
          <a
            [href]="profile.resumePath"
            download="Sk-Estiaque-Ahmed-Sajal-CV.pdf"
            class="col-span-2 inline-flex min-h-11 items-center justify-center rounded-xl border border-line bg-card px-3 text-center sm:px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-card-hover"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>

    <!-- Bento Highlights -->
    <section
      aria-label="Core engineering highlights"
      class="grid gap-3 pb-12 sm:grid-cols-3 sm:gap-4 sm:pb-16"
    >
      @for (item of profile.highlights; track item.label) {
        <div class="rounded-2xl border border-line bg-card p-5 sm:p-6">
          <p class="font-mono text-xs uppercase tracking-wider text-ink-muted">{{ item.label }}</p>
          <p class="mt-2 font-display text-lg font-bold text-ink">{{ item.value }}</p>
        </div>
      }
    </section>

    <!-- Featured Projects Bento -->
    <section aria-labelledby="featured-projects-heading" class="space-y-6 pb-12 sm:pb-16">
      <div class="flex items-end justify-between gap-4">
        <div>
          <p class="font-mono text-xs uppercase tracking-wider text-accent">Selected Work</p>
          <h2
            id="featured-projects-heading"
            class="mt-1 font-display text-2xl font-bold sm:text-3xl"
          >
            Featured Projects
          </h2>
        </div>
        <a
          routerLink="/projects"
          class="inline-flex min-h-11 shrink-0 items-center text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
        >
          View all &rarr;
        </a>
      </div>

      <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        @for (project of featuredProjects(); track project.id) {
          <article
            class="group relative flex flex-col justify-between rounded-2xl border border-line bg-card p-5 sm:p-6 transition-colors hover:border-line-strong hover:bg-card-hover"
          >
            <div class="space-y-3">
              <app-badge class="block" [label]="project.category" tone="accent" />

              <h3 class="font-display text-xl font-bold text-ink">
                <a
                  [routerLink]="['/projects', project.slug]"
                  class="transition-colors group-hover:text-accent after:absolute after:inset-0 after:rounded-2xl"
                >
                  {{ project.title }}
                </a>
              </h3>

              <p class="text-sm leading-relaxed text-ink-secondary">{{ project.summary }}</p>
            </div>

            <div class="mt-6 flex flex-wrap gap-1.5">
              @for (tech of project.stack; track tech) {
                <app-badge [label]="tech" />
              }
            </div>
          </article>
        }
      </div>
    </section>

    <!-- Skills & Experience Snapshot -->
    <section aria-label="Skills and experience overview" class="space-y-6">
      <div class="rounded-2xl border border-line bg-card p-5 sm:p-6">
        <p class="font-mono text-xs uppercase tracking-wider text-accent">Core Stack</p>
        <h2 class="mt-1 font-display text-xl font-bold">Technologies</h2>
        <dl class="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (group of skills; track group.category) {
            <div>
              <dt class="text-xs font-medium text-ink-muted">{{ group.category }}</dt>
              <dd class="mt-2 flex flex-wrap gap-1.5">
                @for (item of group.items; track item) {
                  <app-badge [label]="item" />
                }
              </dd>
            </div>
          }
        </dl>
      </div>

      <div class="rounded-2xl border border-line bg-card p-5 sm:p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="font-mono text-xs uppercase tracking-wider text-accent">Career</p>
            <h2 class="mt-1 font-display text-xl font-bold">Experience</h2>
          </div>
          <a
            routerLink="/about"
            class="inline-flex min-h-11 shrink-0 items-center text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
          >
            Full timeline &rarr;
          </a>
        </div>

        <ol class="mt-5 space-y-5">
          @for (job of experience; track job.id) {
            <li class="border-l border-line pl-4">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h3 class="font-semibold text-ink">{{ job.role }} · {{ job.company }}</h3>
                <span class="font-mono text-xs text-ink-muted">{{ job.period }}</span>
              </div>
              <p class="mt-1 text-sm text-ink-secondary">{{ job.summary }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Home {
  private readonly seo = inject(SeoService);

  protected readonly profile = PROFILE_DATA;
  protected readonly skills = SKILLS_DATA;
  protected readonly experience = EXPERIENCE_DATA;
  protected readonly featuredProjects = computed(() => PROJECTS_DATA.filter((p) => p.featured));

  constructor() {
    this.seo.update({
      title: `${PROFILE_DATA.fullName} — ${PROFILE_DATA.role}`,
      description: PROFILE_DATA.subheadline,
    });
  }
}
