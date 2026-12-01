import { Component, input } from '@angular/core';

@Component({
  selector: 'mt-icon',
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      @switch (name()) {
        @case ('orbit') { <path d="m5 14 7-7 7 7v5H5z"/><ellipse cx="12" cy="14" rx="11" ry="3.5" transform="rotate(-22 12 14)"/> }
        @case ('menu') { <path d="M4 6h16M8 12h12m-8 6h8" stroke-width="1.85"/> }
        @case ('close') { <path d="m6 6 12 12M18 6 6 18"/> }
        @case ('chevron') { <path d="m7 10 5 5 5-5"/> }
        @case ('light') { <path d="M8 18h8M9 21h6M8 15c0-2.5-2-2.6-2-6a6 6 0 1 1 12 0c0 3.4-2 3.5-2 6Z"/><circle cx="12" cy="9" r="1.2"/> }
        @case ('curtain') { <path d="M3 4h18M4 4v15h16V4M4 15c4-2 6-6 6-11m10 11c-4-2-6-6-6-11"/><circle cx="4" cy="15" r="1.25"/><circle cx="20" cy="15" r="1.25"/> }
        @case ('climate') { <path d="M12 2.5v19m-8.2-14 16.4 9.5m0-9.5L3.8 17M9 4.5l3 2 3-2M9 19.5l3-2 3 2"/><circle cx="12" cy="12" r="2.1"/> }
        @case ('lock') { <path d="M4 11 12 4l8 7v8H4zM9 12v-1a3 3 0 0 1 6 0v1m-6 0h6v5H9Z"/><circle cx="12" cy="14.4" r=".65"/> }
        @case ('camera') { <path d="M4 7h11v9H4zM15 10l5-3v9l-5-3M7 16v3h6"/><circle cx="9.5" cy="11.4" r="1.6"/> }
        @case ('audio') { <path d="M4 10h4l5-4v12l-5-4H4Zm12-1a4.4 4.4 0 0 1 0 6m2.4-8.5a7.9 7.9 0 0 1 0 11"/><circle cx="4.3" cy="12" r="1.1"/> }
        @case ('knx') { <path d="M5 7h14M5 17h14M12 7v10"/><circle cx="5" cy="7" r="1.8"/><circle cx="19" cy="7" r="1.8"/><circle cx="5" cy="17" r="1.8"/><circle cx="19" cy="17" r="1.8"/><circle cx="12" cy="12" r="1.8"/> }
        @case ('wireless') { <path d="M3.3 8.7a13.3 13.3 0 0 1 17.4 0M6.8 12a8 8 0 0 1 10.4 0m-7.4 3.2a3.4 3.4 0 0 1 4.4 0"/><circle cx="12" cy="19" r="1.27"/> }
        @case ('layers') { <path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5"/> }
        @case ('link') { <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7m2.2 5.8a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/> }
        @case ('shield') { <path d="m12 3 7 3v5c0 4.6-2.9 7.9-7 10-4.1-2.1-7-5.4-7-10V6zM9 12l2 2 4-4"/> }
        @case ('certificate') { <path d="M13 19H5V4h14v8M8 8h8m-8 4h4m2 6-1 3 3-1 3 1-1-3"/><circle cx="16" cy="16" r="2.5"/> }
        @case ('plan') { <path d="M4 5h16v14H4zm0 6h8V5m0 6v8m4-8h4m-4 0v4"/> }
        @case ('check') { <path d="m5 12 4.5 4.5L19 7"/><circle cx="19" cy="7" r="1.4"/> }
      }
    </svg>
  `,
  styles: `:host{width:24px;height:24px;display:inline-flex;flex:none}svg{width:100%;height:100%;overflow:visible}`,
})
export class SiteIcon {
  readonly name = input.required<string>();
}
