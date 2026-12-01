import { ChangeDetectionStrategy, Component, ElementRef, effect, inject, signal, viewChild } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { navigation } from './site-content';
import { SiteIcon } from './site-icon';
import { SiteLanguage } from './site-language';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, SiteIcon],
  templateUrl: './site-shell.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteShell {
  private readonly header = viewChild<ElementRef<HTMLElement>>('siteHeader');
  private readonly menuDialog = viewChild.required<ElementRef<HTMLDialogElement>>('menuDialog');

  readonly navigation = navigation;
  readonly menuOpen = signal(false);
  readonly language = inject(SiteLanguage);

  constructor() {
    inject(ViewportScroller).setOffset(() => [0, this.header()?.nativeElement.offsetHeight ?? 0]);
    const router = inject(Router);
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      const copy = this.language.text();
      const route = router.lastSuccessfulNavigation() ? router.routerState.snapshot.root.firstChild : null;
      const protocol: unknown = route?.data['protocol'];
      const page = protocol === 'knx' || protocol === 'zigbee' ? copy.protocols[protocol] : undefined;
      title.setTitle(page ? `${page.heading} | MAR.tech` : copy.title);
      meta.updateTag({ name: 'description', content: page?.detail ?? copy.description });
    });
  }

  openMenu(event: MouseEvent): void {
    const trigger = event.currentTarget as HTMLButtonElement;
    const menu = this.menuDialog().nativeElement;
    const { left, top, width, height } = trigger.getBoundingClientRect();
    const centerX = left + width / 2;
    const inlineEnd = this.language.rtl()
      ? centerX
      : trigger.ownerDocument.documentElement.clientWidth - centerX;

    menu.style.setProperty('--menu-origin-inline', `${inlineEnd}px`);
    menu.style.setProperty('--menu-origin-block', `${top + height / 2}px`);
    menu.showModal();
    this.menuOpen.set(true);
  }

  closeMenu(): void {
    this.menuDialog().nativeElement.close();
  }
}
