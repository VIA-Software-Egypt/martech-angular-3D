import { afterNextRender, DestroyRef, ElementRef, inject } from '@angular/core';

export function observeScrollReveals(): void {
  const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const destroyRef = inject(DestroyRef);

  afterNextRender(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute('data-scroll-reveal', 'revealed');
        observer.unobserve(target);
      }
    }, { rootMargin: '0px 0px -48px 0px' });

    for (const item of host.querySelectorAll('[data-scroll-reveal]')) {
      item.setAttribute('data-scroll-reveal', 'pending');
      observer.observe(item);
    }
    destroyRef.onDestroy(() => observer.disconnect());
  });
}
