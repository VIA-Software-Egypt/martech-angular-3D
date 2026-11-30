import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SiteIcon } from './site-icon';
import { SiteLanguage } from './site-language';

@Component({
  selector: 'mt-protocol-page',
  imports: [RouterLink, SiteIcon],
  templateUrl: './protocol-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProtocolPage {
  readonly protocolId = inject(ActivatedRoute).snapshot.data['protocol'] as 'knx' | 'zigbee';
  readonly text = inject(SiteLanguage).text;
  readonly protocol = computed(() => this.text().protocols[this.protocolId]);
}
