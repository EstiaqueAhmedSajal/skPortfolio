import { Service, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PROFILE_DATA } from '@data/profile.data';

export interface SeoPayload {
  readonly title: string;
  readonly description: string;
}

@Service()
export class SeoService {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  update(payload: SeoPayload): void {
    const fullTitle = payload.title.includes(PROFILE_DATA.fullName)
      ? payload.title
      : `${payload.title} — ${PROFILE_DATA.fullName}`;

    this.titleService.setTitle(fullTitle);
    this.metaService.updateTag({ name: 'description', content: payload.description });
    this.metaService.updateTag({ property: 'og:title', content: fullTitle });
    this.metaService.updateTag({ property: 'og:description', content: payload.description });
  }
}
