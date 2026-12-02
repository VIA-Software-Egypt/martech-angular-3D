import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { observeScrollReveals } from './scroll-reveal';
import { SiteIcon } from './site-icon';
import { SiteLanguage } from './site-language';
import { SitePage } from './site-pages';

const productBrands = {
  knx: [
    {
      name: 'INTERRA',
      photos: [
        { id: 'interra-touch-panel', width: 441, height: 800, cover: false },
        { id: 'interra-room-controller', width: 638, height: 695, cover: false },
      ],
    },
    {
      name: 'HDL',
      photos: [
        { id: 'hdl-touch-panel', width: 463, height: 218, cover: false },
        { id: 'hdl-curtain-keypad', width: 349, height: 348, cover: false },
      ],
    },
  ],
  zigbee: [
    {
      name: 'ORVIBO',
      photos: [
        { id: 'orvibo-mixpad-10', width: 800, height: 461, cover: false },
        { id: 'orvibo-mixswitch', width: 800, height: 600, cover: true },
        { id: 'orvibo-v5-lock', width: 612, height: 1200, cover: false },
      ],
    },
  ],
} as const;

@Component({
  selector: 'mt-protocol-page',
  imports: [RouterLink, SiteIcon],
  templateUrl: './protocol-page.html',
  styleUrl: './protocol-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProtocolPage {
  readonly protocolId = (inject(ActivatedRoute).snapshot.data['sitePage'] as SitePage).id as keyof typeof productBrands;
  readonly language = inject(SiteLanguage);
  readonly text = this.language.text;
  readonly protocol = computed(() => this.text().protocols[this.protocolId]);
  readonly brands = productBrands[this.protocolId];
  readonly knxPartners = [...productBrands.knx.map(brand => brand.name), 'Zennio', 'Ekinex'];

  constructor() {
    observeScrollReveals();
  }
}
