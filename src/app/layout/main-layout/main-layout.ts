import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ThemeService } from '@core/services/theme';
import { PROFILE_DATA } from '@data/profile.data';

interface NavItem {
  readonly label: string;
  readonly path: string;
  readonly exact: boolean;
}

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="flex min-h-dvh flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-contrast"
      >
        Skip to main content
      </a>

      <header
        class="sticky top-0 z-40 border-b border-line backdrop-blur-md"
        [style.background-color]="'var(--surface-glass)'"
      >
        <div
          class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-2 px-4 py-3 sm:h-16 sm:flex-nowrap sm:px-6 sm:py-0 lg:px-8"
        >
          <a
            routerLink="/"
            class="flex items-center gap-2 font-display text-base font-bold tracking-tight text-ink transition-opacity hover:opacity-80"
          >
            <span class="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true"></span>
            <span>{{ profile.fullName }}</span>
          </a>

          <nav
            aria-label="Primary navigation"
            class="order-last -mx-3 flex w-[calc(100%+1.5rem)] items-center justify-between sm:order-none sm:mx-0 sm:ml-auto sm:w-auto sm:gap-2"
          >
            @for (item of navItems; track item.path) {
              <a
                [routerLink]="item.path"
                routerLinkActive="text-ink bg-card"
                [routerLinkActiveOptions]="{ exact: item.exact }"
                class="rounded-lg px-3 py-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                {{ item.label }}
              </a>
            }
          </nav>

          <button
            type="button"
            (click)="theme.toggle()"
            [attr.aria-label]="theme.isDark() ? 'Switch to light theme' : 'Switch to dark theme'"
            [attr.aria-pressed]="theme.isDark()"
            class="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-card text-sm text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
          >
            @if (theme.isDark()) {
              <span aria-hidden="true">☀</span>
            } @else {
              <span aria-hidden="true">☾</span>
            }
          </button>
        </div>
      </header>

      <main id="main-content" class="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <router-outlet />
      </main>

      <footer class="border-t border-line py-8">
        <div
          class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-ink-muted sm:flex-row sm:px-6 lg:px-8"
        >
          <p>{{ profile.fullName }} · {{ profile.role }}</p>
          <div class="flex items-center gap-5">
            @for (social of profile.socials; track social.label) {
              <a
                [href]="social.href"
                target="_blank"
                rel="noopener noreferrer"
                class="transition-colors hover:text-ink"
              >
                {{ social.label }}
              </a>
            }
          </div>
        </div>
      </footer>
    </div>
  `,
})
export class MainLayout {
  protected readonly theme = inject(ThemeService);
  protected readonly profile = PROFILE_DATA;

  protected readonly navItems: readonly NavItem[] = [
    { label: 'Home', path: '/', exact: true },
    { label: 'Projects', path: '/projects', exact: false },
    { label: 'About', path: '/about', exact: true },
    { label: 'Contact', path: '/contact', exact: true },
  ];
}
