import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="flex flex-col items-center justify-center py-20 text-center">
      <p class="font-mono text-sm text-accent">404</p>
      <h1 class="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
        Page not found
      </h1>
      <p class="mt-3 max-w-md text-ink-secondary">
        The route you requested does not exist or has moved.
      </p>
      <a
        routerLink="/"
        class="mt-6 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
      >
        Back to Home
      </a>
    </section>
  `,
})
export class NotFound {}
