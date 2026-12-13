import { isPlatformBrowser } from '@angular/common';
import { DestroyRef, PLATFORM_ID, Service, inject, signal } from '@angular/core';

@Service()
export class MotionService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly reducedSignal = signal(false);

  readonly prefersReducedMotion = this.reducedSignal.asReadonly();

  constructor() {
    if (!isPlatformBrowser(this.platformId) || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedSignal.set(mediaQuery.matches);

    const listener = (event: MediaQueryListEvent): void => {
      this.reducedSignal.set(event.matches);
    };

    mediaQuery.addEventListener('change', listener);
    this.destroyRef.onDestroy(() => mediaQuery.removeEventListener('change', listener));
  }
}
