import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, Service, computed, effect, inject, signal } from '@angular/core';

export type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'portfolio-theme';

@Service()
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly modeSignal = signal<ThemeMode>(this.resolveInitialTheme());

  readonly mode = this.modeSignal.asReadonly();
  readonly isDark = computed(() => this.modeSignal() === 'dark');

  constructor() {
    effect(() => {
      const current = this.modeSignal();
      this.document.documentElement.dataset['theme'] = current;

      if (isPlatformBrowser(this.platformId)) {
        try {
          localStorage.setItem(THEME_STORAGE_KEY, current);
        } catch {
          // Ignore storage quota / privacy mode errors
        }
      }
    });
  }

  toggle(): void {
    this.modeSignal.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  setMode(mode: ThemeMode): void {
    this.modeSignal.set(mode);
  }

  private resolveInitialTheme(): ThemeMode {
    if (!isPlatformBrowser(this.platformId)) {
      return 'dark';
    }

    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch {
      // Fallback to default dark-first theme
    }

    return 'dark';
  }
}
