import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('defaults to dark theme and toggles cleanly to light', () => {
    const service = TestBed.inject(ThemeService);
    const doc = TestBed.inject(DOCUMENT);

    expect(service.mode()).toBe('dark');
    expect(service.isDark()).toBe(true);

    service.toggle();
    TestBed.tick();

    expect(service.mode()).toBe('light');
    expect(service.isDark()).toBe(false);
    expect(doc.documentElement.dataset['theme']).toBe('light');
  });
});
