import { DOCUMENT } from '@angular/common';
import {
  afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef,
  computed, inject, signal, viewChild,
} from '@angular/core';
import {
  AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, Validators,
} from '@angular/forms';
import { navigation, processSteps, projectStages, projectTypes, questions, scenes } from './site-content';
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
  private readonly hero = viewChild.required<ElementRef<HTMLElement>>('hero');
  private readonly tour = viewChild.required<ElementRef<HTMLElement>>('tour');
  private readonly engineering = viewChild.required<ElementRef<HTMLElement>>('engineering');
  private readonly pageProgress = viewChild.required<ElementRef<HTMLElement>>('pageProgress');
  private readonly menuDialog = viewChild.required<ElementRef<HTMLDialogElement>>('menuDialog');
  private readonly consultation = viewChild.required<ElementRef<HTMLElement>>('consultation');
  private win: Window | null = null;
  private reducedMotion?: MediaQueryList;

  readonly navigation = navigation;
  readonly scenes = scenes;
  readonly processSteps = processSteps;
  readonly questions = questions;
  readonly projectTypes = projectTypes;
  readonly projectStages = projectStages;
  readonly menuOpen = signal(false);
  readonly sceneIndex = signal(0);
  readonly scene = computed(() => scenes[this.sceneIndex()]);
  readonly expandedQuestion = signal<number | null>(null);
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
    afterNextRender(() => this.watchScroll());
  }

  private watchScroll(): void {
    const win = this.document.defaultView;
    if (!win) return;
    this.win = win;
    const media = win.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = media;
    let frame = 0;

    const progress = (section: HTMLElement, pin: number): number => {
      const rect = section.getBoundingClientRect();
      const stage = section.firstElementChild?.getBoundingClientRect().height ?? win.innerHeight;
      return Math.max(0, Math.min(1, (pin - rect.top) / Math.max(1, rect.height - stage)));
    };

    const update = () => {
      frame = 0;
      const headerHeight = this.document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;
      const pageMax = this.document.documentElement.scrollHeight - win.innerHeight;
      this.pageProgress().nativeElement.style.setProperty('--page-progress', String(pageMax > 0 ? win.scrollY / pageMax : 0));
      const opening = this.hero().nativeElement;
      const tour = this.tour().nativeElement;
      const engineering = this.engineering().nativeElement;
      const heroProgress = media.matches ? 1 : progress(opening, headerHeight);
      const cutawayProgress = media.matches ? 1 : progress(engineering, headerHeight);
      opening.style.setProperty('--motion', heroProgress.toFixed(3));
      engineering.style.setProperty('--motion', cutawayProgress.toFixed(3));
      if (!media.matches) {
        this.sceneIndex.set(Math.min(scenes.length - 1, Math.floor(progress(tour, headerHeight) * scenes.length)));
      }
    };

    const queueUpdate = () => {
      if (!frame) frame = win.requestAnimationFrame(update);
    };
    update();
    win.addEventListener('scroll', queueUpdate, { passive: true });
    win.addEventListener('resize', queueUpdate);
    media.addEventListener('change', queueUpdate);
    this.destroyRef.onDestroy(() => {
      win.removeEventListener('scroll', queueUpdate);
      win.removeEventListener('resize', queueUpdate);
      media.removeEventListener('change', queueUpdate);
      if (frame) win.cancelAnimationFrame(frame);
    });
  }

  chooseScene(index: number): void {
    if (!this.win || this.reducedMotion?.matches) {
      this.sceneIndex.set(index);
      return;
    }
    const tour = this.tour().nativeElement;
    const pin = this.document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;
    const start = this.win.scrollY + tour.getBoundingClientRect().top - pin;
    const stageHeight = tour.firstElementChild?.getBoundingClientRect().height ?? this.win.innerHeight;
    const travel = tour.getBoundingClientRect().height - stageHeight;
    this.sceneIndex.set(index);
    this.win.scrollTo({ top: start + travel * ((index + 0.5) / scenes.length), behavior: 'instant' });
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
        this.win?.requestAnimationFrame(() => this.consultation().nativeElement.focus({ preventScroll: true }));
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
