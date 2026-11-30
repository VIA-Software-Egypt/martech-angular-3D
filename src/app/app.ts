import { DOCUMENT } from '@angular/common';
import {
  afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef,
  computed, effect, inject, signal, viewChild,
} from '@angular/core';
import {
  AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, Validators,
} from '@angular/forms';
import { projectStages, projectTypes, sceneKeys } from './site-content';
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
  imports: [ReactiveFormsModule, SiteIcon],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly language = inject(SiteLanguage);
  private readonly consultation = viewChild.required<ElementRef<HTMLElement>>('consultation');
  private readonly pageHidden = signal(false);
  private readonly tourAuto = signal(true);

  readonly text = this.language.text;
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
  private readonly serverFieldErrors = signal<string[]>([]);
  readonly form = this.formBuilder.group({
    name: ['', [trimmedRequired, Validators.maxLength(100)]],
    phone: ['', [phoneValidator, Validators.maxLength(28)]],
    projectType: ['', Validators.required],
    projectStage: ['', Validators.required],
    location: ['', [trimmedRequired, Validators.maxLength(120)]],
    inquiry: ['', Validators.maxLength(1500)],
  });

  constructor() {
    afterNextRender(() => {
      this.watchMotionPreferences();
      this.observeSectionReveals();
    });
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

  private observeSectionReveals(): void {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute('data-scroll-reveal', 'revealed');
        observer.unobserve(target);
      }
    }, { rootMargin: '0px 0px -48px 0px' });

    for (const section of this.host.nativeElement.querySelectorAll('[data-scroll-reveal]')) {
      section.setAttribute('data-scroll-reveal', 'pending');
      observer.observe(section);
    }
    this.destroyRef.onDestroy(() => observer.disconnect());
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

  clearServerError(field: keyof typeof this.form.controls): void {
    if (!this.serverFieldErrors().includes(field)) return;
    this.serverFieldErrors.update(fields => fields.filter(key => key !== field));
  }

  fieldError(field: keyof typeof this.form.controls): string {
    const control = this.form.controls[field];
    const invalid = this.serverFieldErrors().includes(field) || (control.invalid && (this.submitted() || control.touched));
    return invalid ? this.text().consultation.errors[field] : '';
  }

  async sendConsultation(): Promise<void> {
    if (this.sending() || this.sent()) return;
    this.submitted.set(true);
    this.requestError.set(null);
    this.serverFieldErrors.set([]);
    if (this.form.invalid) {
      this.document.getElementById(Object.keys(this.form.controls).find(key => this.form.get(key)?.invalid) ?? '')?.focus();
      return;
    }

    this.sending.set(true);
    try {
      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(this.form.getRawValue()),
        signal: AbortSignal.timeout(12_000),
      });
      const result = await response.json();
      if (response.status === 422 && result.errors) {
        const fields = Object.keys(result.errors);
        this.serverFieldErrors.set(fields);
        this.document.getElementById(fields[0])?.focus();
      } else if (response.ok && result.ok === true) {
        this.sent.set(true);
        this.form.reset();
        this.document.defaultView?.requestAnimationFrame(() => {
          this.consultation().nativeElement.focus({ preventScroll: true });
        });
      } else {
        this.requestError.set('sendError');
      }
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
