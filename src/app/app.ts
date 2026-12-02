import { DOCUMENT } from '@angular/common';
import {
  afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef,
  computed, effect, inject, signal, viewChild,
} from '@angular/core';
import {
  AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { observeScrollReveals } from './scroll-reveal';
import { projectStages, projectTypes, sceneKeys, translations } from './site-content';
import { SiteIcon } from './site-icon';
import { SiteLanguage } from './site-language';

function phoneValidator(control: AbstractControl<string>) {
  const normalized = control.value
    .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[\s().-]/g, '');
  return /^\+?[0-9]{7,15}$/.test(normalized) ? null : { phone: true };
}

function trimmedRequired(control: AbstractControl<string>) {
  return control.value.trim() ? null : { required: true };
}

@Component({
  selector: 'mt-home',
  imports: [ReactiveFormsModule, RouterLink, SiteIcon],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly language = inject(SiteLanguage);
  private readonly consultation = viewChild.required<ElementRef<HTMLElement>>('consultation');
  private readonly pageHidden = signal(false);
  private readonly tourAuto = signal(true);

  readonly text = this.language.text;
  readonly engineeringImageSizes = '(max-width: 390px) calc(100vw - 78px), (max-width: 700px) calc(90vw - 42px), (max-width: 1264px) 44vw, 38rem';
  readonly deviceBrands = ['ORVIBO', 'INTERRA', 'HDL', 'Zennio', 'Ekinex'] as const;
  readonly sceneKeys = sceneKeys;
  readonly projectTypes = projectTypes;
  readonly projectStages = projectStages;
  readonly motionEnabled = signal(false);
  readonly tourFocused = signal(false);
  readonly tourPlaying = computed(() => this.motionEnabled() && this.tourAuto() && !this.tourFocused());
  readonly sceneIndex = signal(0);
  readonly sceneKey = computed(() => sceneKeys[this.sceneIndex()]);
  readonly submitted = signal(false);
  readonly sending = signal(false);
  readonly sent = signal(false);
  readonly requestError = signal<'sendError' | 'connectionError' | null>(null);
  readonly form = this.formBuilder.group({
    name: ['', [trimmedRequired, Validators.maxLength(100)]],
    phone: ['', [phoneValidator, Validators.maxLength(28)]],
    projectType: this.formBuilder.control<(typeof projectTypes)[number] | ''>('', Validators.required),
    projectStage: this.formBuilder.control<(typeof projectStages)[number] | ''>('', Validators.required),
    location: ['', [trimmedRequired, Validators.maxLength(120)]],
    inquiry: ['', Validators.maxLength(1500)],
  });

  constructor() {
    afterNextRender(() => this.watchMotionPreferences());
    observeScrollReveals();
    effect(onCleanup => {
      if (!this.tourPlaying() || this.pageHidden()) return;
      const win = this.document.defaultView;
      if (!win) return;
      const timer = win.setInterval(() => {
        this.sceneIndex.update(index => (index + 1) % sceneKeys.length);
      }, 6500);
      onCleanup(() => win.clearInterval(timer));
    });
  }

  private watchMotionPreferences(): void {
    const win = this.document.defaultView;
    if (!win) return;
    const preference = win.matchMedia('(prefers-reduced-motion: reduce)');
    const applyPreference = () => this.motionEnabled.set(!preference.matches);
    const updateVisibility = () => this.pageHidden.set(this.document.hidden);
    applyPreference();
    updateVisibility();
    preference.addEventListener('change', applyPreference);
    this.document.addEventListener('visibilitychange', updateVisibility);
    this.destroyRef.onDestroy(() => {
      preference.removeEventListener('change', applyPreference);
      this.document.removeEventListener('visibilitychange', updateVisibility);
    });
  }

  leaveTour(event: FocusEvent): void {
    const control = event.currentTarget as HTMLElement;
    if (!control.contains(event.relatedTarget as Node | null)) this.tourFocused.set(false);
  }

  chooseScene(index: number): void {
    this.tourAuto.set(false);
    this.sceneIndex.set(index);
  }

  onSceneKey(event: KeyboardEvent, index: number): void {
    const count = sceneKeys.length;
    const previous = (index + count - 1) % count;
    const following = (index + 1) % count;
    const rtl = this.language.rtl();
    const positions: Record<string, number> = {
      ArrowLeft: rtl ? following : previous,
      ArrowRight: rtl ? previous : following,
      Home: 0,
      End: count - 1,
    };
    const next = positions[event.key];
    if (next === undefined) return;
    event.preventDefault();
    this.chooseScene(next);
    this.document.getElementById('tab-' + sceneKeys[next])?.focus({ preventScroll: true });
  }

  fieldError(field: keyof typeof this.form.controls): string {
    const control = this.form.controls[field];
    const invalid = control.invalid && (this.submitted() || control.touched);
    return invalid ? this.text().consultation.errors[field] : '';
  }

  async sendConsultation(): Promise<void> {
    if (this.sending() || this.sent()) return;
    this.submitted.set(true);
    this.requestError.set(null);
    if (this.form.invalid) {
      this.document.getElementById(Object.keys(this.form.controls).find(key => this.form.get(key)?.invalid) ?? '')?.focus();
      return;
    }

    this.sending.set(true);
    try {
      const { name, phone, projectType, projectStage, location, inquiry } = this.form.getRawValue();
      const { types, stages } = translations.ar.consultation;
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: 'service_o485kk8',
          template_id: 'template_hls31d3',
          user_id: '1SW4GF-OnKyu2ZMyp',
          template_params: {
            name: name.trim(),
            phone: phone.trim(),
            projectType: projectType && types[projectType],
            projectStage: projectStage && stages[projectStage],
            location: location.trim(),
            inquiry: inquiry.trim(),
          },
        }),
        signal: AbortSignal.timeout(12_000),
      });
      if (!response.ok) {
        console.warn('EmailJS request failed', response.status);
        this.requestError.set('sendError');
        return;
      }
      this.sent.set(true);
      this.form.reset();
      this.document.defaultView?.requestAnimationFrame(() => {
        this.consultation().nativeElement.focus({ preventScroll: true });
      });
    } catch {
      this.requestError.set('connectionError');
    } finally {
      this.sending.set(false);
    }
  }

  resetConsultation(): void {
    this.submitted.set(false);
    this.sent.set(false);
  }
}
