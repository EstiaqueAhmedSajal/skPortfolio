import { Component, input } from '@angular/core';

@Component({
  selector: 'app-badge',
  template: `
    <span
      class="inline-flex items-center rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium"
      [class.border-line]="tone() === 'neutral'"
      [class.bg-elevated]="tone() === 'neutral'"
      [class.text-ink-secondary]="tone() === 'neutral'"
      [class.border-transparent]="tone() === 'accent'"
      [class.bg-accent-soft]="tone() === 'accent'"
      [class.text-accent]="tone() === 'accent'"
    >
      {{ label() }}
    </span>
  `,
})
export class Badge {
  readonly label = input.required<string>();
  readonly tone = input<'neutral' | 'accent'>('neutral');
}
