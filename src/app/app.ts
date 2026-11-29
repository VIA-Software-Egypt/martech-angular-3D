import { DOCUMENT } from '@angular/common';
import {
  afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef,
  computed, effect, inject, signal, viewChild,
} from '@angular/core';
import {
  AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, Validators,
} from '@angular/forms';
import {
  navigation, processSteps, projectStages, projectTypes, questions, scenes, solutions, technology,
} from './site-content';
import { SiteIcon } from './site-icon';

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
  selector: 'app-root',
  imports: [ReactiveFormsModule, SiteIcon],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly menuDialog = viewChild.required<ElementRef<HTMLDialogElement>>('menuDialog');
  private readonly consultation = viewChild.required<ElementRef<HTMLElement>>('consultation');
  private readonly pageHidden = signal(false);
  private readonly tourAuto = signal(true);

  readonly navigation = navigation;
  readonly scenes = scenes;
  readonly solutions = solutions;
  readonly technology = technology;
  readonly processSteps = processSteps;
  readonly questions = questions;
  readonly projectTypes = projectTypes;
  readonly projectStages = projectStages;
  readonly menuOpen = signal(false);
  readonly motionEnabled = signal(false);
  readonly tourFocused = signal(false);
  readonly tourPlaying = computed(() => this.motionEnabled() && this.tourAuto() && !this.tourFocused());
  readonly sceneIndex = signal(0);
  readonly scene = computed(() => scenes[this.sceneIndex()]);
  readonly expandedQuestion = signal<number | null>(0);
  readonly submitted = signal(false);
  readonly sending = signal(false);
  readonly sent = signal(false);
  readonly requestError = signal('');
  readonly serverFieldErrors = signal<Record<string, string>>({});
  readonly form = this.formBuilder.group({
    name: ['', [trimmedRequired, Validators.maxLength(100)]],
    phone: ['', [phoneValidator, Validators.maxLength(28)]],
    projectType: ['', Validators.required],
    projectStage: ['', Validators.required],
    location: ['', [trimmedRequired, Validators.maxLength(120)]],
  });

  constructor() {
    afterNextRender(() => this.watchMotionPreferences());
    effect(onCleanup => {
      if (!this.tourPlaying() || this.pageHidden()) return;
      const win = this.document.defaultView;
      if (!win) return;
      const timer = win.setInterval(() => {
        this.sceneIndex.update(index => (index + 1) % scenes.length);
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
    const last = scenes.length - 1;
    const positions: Record<string, number> = {
      ArrowLeft: (index + 1) % scenes.length,
      ArrowRight: (index + last) % scenes.length,
      Home: 0,
      End: last,
    };
    const next = positions[event.key];
    if (next === undefined) return;
    event.preventDefault();
    this.chooseScene(next);
    this.document.getElementById('tab-' + scenes[next].key)?.focus({ preventScroll: true });
  }

  openMenu(): void {
    this.menuOpen.set(true);
    this.menuDialog().nativeElement.showModal();
  }

  closeMenu(): void {
    if (this.menuDialog().nativeElement.open) this.menuDialog().nativeElement.close();
  }

  toggleQuestion(index: number): void {
    this.expandedQuestion.update(current => current === index ? null : index);
  }

  clearServerError(field: keyof typeof this.form.controls): void {
    if (!this.serverFieldErrors()[field]) return;
    this.serverFieldErrors.update(errors => ({ ...errors, [field]: '' }));
  }

  fieldError(field: keyof typeof this.form.controls): string {
    const server = this.serverFieldErrors()[field];
    if (server) return server;
    const control = this.form.controls[field];
    if ((!this.submitted() && !control.touched) || !control.invalid) return '';
    const messages = {
      name: 'اكتب اسمك الكامل.',
      phone: 'اكتب رقم هاتف صحيح عشان نقدر نتواصل معك.',
      projectType: 'اختر نوع المشروع.',
      projectStage: 'اختر مرحلة المشروع.',
      location: 'اكتب المدينة أو المنطقة.',
    };
    return messages[field];
  }

  async sendConsultation(): Promise<void> {
    if (this.sending() || this.sent()) return;
    this.submitted.set(true);
    this.requestError.set('');
    this.serverFieldErrors.set({});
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
        this.serverFieldErrors.set(result.errors);
        this.document.getElementById(Object.keys(result.errors)[0])?.focus();
      } else if (response.ok && result.ok === true) {
        this.sent.set(true);
        this.form.reset();
        this.document.defaultView?.requestAnimationFrame(() => {
          this.consultation().nativeElement.focus({ preventScroll: true });
        });
      } else {
        this.requestError.set('تعذّر إرسال الطلب. جرّب مرة تانية.');
      }
    } catch {
      this.requestError.set('تعذّر الاتصال بخدمة الاستشارات. جرّب مرة تانية.');
    } finally {
      this.sending.set(false);
    }
  }

  resetConsultation(): void {
    this.submitted.set(false);
    this.sent.set(false);
  }
}
