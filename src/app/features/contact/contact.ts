import { Component, inject, signal } from '@angular/core';
import { SeoService } from '@core/services/seo';
import { PROFILE_DATA } from '@data/profile.data';

@Component({
  selector: 'app-contact',
  template: `
    <section class="mx-auto max-w-2xl space-y-8">
      <header class="space-y-3">
        <p class="font-mono text-xs uppercase tracking-wider text-accent">Contact</p>
        <h1 class="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Let&apos;s build something meaningful.
        </h1>
        <p class="text-ink-secondary">
          Reach out directly via email or social channels. Web3Forms serverless submission is
          configured in <code class="font-mono text-xs">src/environments/environment.ts</code>.
        </p>
      </header>

      <div class="rounded-2xl border border-line bg-card p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p class="font-mono text-xs uppercase tracking-wider text-ink-muted">Direct Email</p>
            <a
              [href]="'mailto:' + profile.email"
              class="mt-1 inline-block font-display text-lg font-bold text-ink hover:text-accent"
            >
              {{ profile.email }}
            </a>
          </div>

          <button
            type="button"
            (click)="copyEmail()"
            class="rounded-xl border border-line bg-elevated px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-card-hover"
          >
            @if (copied()) {
              Copied!
            } @else {
              Copy Email
            }
          </button>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  private readonly seo = inject(SeoService);

  protected readonly profile = PROFILE_DATA;
  protected readonly copied = signal(false);

  constructor() {
    this.seo.update({
      title: 'Contact',
      description: `Contact ${PROFILE_DATA.fullName} for engineering opportunities or collaborations.`,
    });
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      this.copied.set(false);
    }
  }
}
