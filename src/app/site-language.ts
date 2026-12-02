import { DOCUMENT } from '@angular/common';
import { Injectable, afterRenderEffect, computed, inject, signal } from '@angular/core';
import { translations } from './site-content';

type Language = keyof typeof translations;
const storageKey = 'martech-language';

@Injectable({ providedIn: 'root' })
export class SiteLanguage {
  private readonly document = inject(DOCUMENT);
  private readonly selected = signal(this.savedLanguage());

  readonly code = this.selected.asReadonly();
  readonly rtl = computed(() => this.code() === 'ar');
  readonly text = computed(() => translations[this.code()]);

  constructor() {
    this.updateDocument();
    // Update direction with the translated DOM so the previous text never uses the new direction.
    afterRenderEffect({ write: () => this.updateDocument() });
  }

  setLanguage(language: Language): void {
    this.selected.set(language);
    try {
      this.document.defaultView?.localStorage.setItem(storageKey, language);
    } catch {
      // Switching still works for this visit when browser storage is unavailable.
    }
  }

  private savedLanguage(): Language {
    try {
      return this.document.defaultView?.localStorage.getItem(storageKey) === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  }

  private updateDocument(): void {
    const root = this.document.documentElement;
    root.lang = this.code();
    root.dir = this.rtl() ? 'rtl' : 'ltr';
  }
}
