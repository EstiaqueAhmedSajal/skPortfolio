import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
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
  host: {
    '(document:keydown.escape)': 'onEscape()',
    '(document:click)': 'onDocumentClick($event)',
  },
  template: `
    <div class="flex min-h-dvh flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-contrast"
      >
        Skip to main content
      </a>

      <header
        #siteHeader
        class="sticky top-0 z-40 border-b border-line backdrop-blur-md"
        [style.background-color]="'var(--surface-glass)'"
      >
        <div
          class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8"
        >
          <a
            routerLink="/"
            (click)="menuOpen.set(false)"
            class="mr-auto flex min-h-11 min-w-0 items-center gap-2 font-display text-base font-bold tracking-tight text-ink transition-opacity hover:opacity-80"
          >
            <span
              class="inline-block h-2 w-2 shrink-0 rounded-full bg-accent"
              aria-hidden="true"
            ></span>
            <span class="truncate">{{ profile.fullName }}</span>
          </a>

          <nav
            id="primary-navigation"
            aria-label="Primary navigation"
            [class.hidden]="!menuOpen()"
            [class.flex]="menuOpen()"
            class="absolute inset-x-0 top-full flex-col gap-1 border-b border-line bg-elevated p-3 shadow-lg sm:static sm:flex sm:flex-row sm:items-center sm:gap-2 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
          >
            @for (item of navItems; track item.path) {
              <a
                [routerLink]="item.path"
                (click)="menuOpen.set(false)"
                routerLinkActive="text-ink bg-card"
                [routerLinkActiveOptions]="{ exact: item.exact }"
                class="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-ink-secondary transition-colors hover:text-ink sm:min-h-9 sm:text-sm"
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
            class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-card text-sm text-ink-secondary transition-colors hover:border-line-strong hover:text-ink sm:h-9 sm:w-9"
          >
            @if (theme.isDark()) {
              <span aria-hidden="true">☀</span>
            } @else {
              <span aria-hidden="true">☾</span>
            }
          </button>

          <button
            #menuButton
            type="button"
            (click)="menuOpen.set(!menuOpen())"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="primary-navigation"
            [attr.aria-label]="menuOpen() ? 'Close menu' : 'Open menu'"
            class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-card text-ink-secondary transition-colors hover:border-line-strong hover:text-ink sm:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-5 w-5"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              @if (menuOpen()) {
                <path d="M6 6l12 12M18 6L6 18" />
              } @else {
                <path d="M4 7h16M4 12h16M4 17h16" />
              }
            </svg>
          </button>
        </div>
      </header>

      <main
        id="main-content"
        class="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      >
        <router-outlet />
      </main>

      <footer class="border-t border-line py-6 sm:py-8">
        <div
          class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-center text-sm text-ink-muted sm:flex-row sm:px-6 lg:px-8"
        >
          <p>{{ profile.fullName }} · {{ profile.role }}</p>
          <div class="flex items-center gap-5">
            @for (social of profile.socials; track social.label) {
              <a
                [href]="social.href"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-11 items-center px-2 transition-colors hover:text-ink"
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
  protected readonly menuOpen = signal(false);

  private readonly siteHeader = viewChild.required<ElementRef<HTMLElement>>('siteHeader');
  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');

  protected readonly navItems: readonly NavItem[] = [
    { label: 'Home', path: '/', exact: true },
    { label: 'Projects', path: '/projects', exact: false },
    { label: 'About', path: '/about', exact: true },
    { label: 'Contact', path: '/contact', exact: true },
  ];

  protected onEscape(): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
      this.menuButton().nativeElement.focus();
    }
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (this.menuOpen() && !event.composedPath().includes(this.siteHeader().nativeElement)) {
      this.menuOpen.set(false);
    }
  }
}
