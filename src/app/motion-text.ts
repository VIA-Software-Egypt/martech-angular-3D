import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { SiteLanguage } from './site-language';

@Component({
  selector: 'mt-motion-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `@for (word of words(); track $index; let last = $last) {
    <bdi class="motion-word">@for (part of word; track $index) {
      <span class="motion-part" [style.--text-delay]="part.delay">{{ part.text }}</span>
    }</bdi>{{ last ? '' : ' ' }}
  }`,
})
export class MotionText {
  private readonly language = inject(SiteLanguage);
  readonly text = input.required<string>();

  readonly words = computed(() => {
    const rtl = this.language.rtl();
    const words = this.text().split(/\s+/).map(word => rtl ? [word] : Array.from(word));
    const count = words.reduce((total, word) => total + word.length, 0);
    const interval = Math.min(rtl ? 95 : 24, 340 / Math.max(1, count - 1));
    let index = 0;
    return words.map(word => word.map(text => ({ text, delay: `${Math.round(index++ * interval)}ms` })));
  });
}
