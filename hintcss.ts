@Component({
  selector: 'app-help-hint',
  standalone: true,
  template: `
    <span class="hint" tabindex="0" [attr.data-tip]="text">?</span>
  `,
  styles: [`
    .hint {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: #888;
      color: #fff;
      font-size: 12px;
      font-weight: bold;
      cursor: help;
    }
    .hint::after {
      content: attr(data-tip);
      position: absolute;
      bottom: 130%;
      left: 50%;
      transform: translateX(-50%);
      background: #222;
      color: #fff;
      padding: 6px 10px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: normal;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity .15s;
      z-index: 10;
    }
    .hint:hover::after,
    .hint:focus::after { opacity: 1; }
  `]
})
export class HelpHintComponent {
  @Input() text = '';
}


import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-help-hint',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="hint"
      tabindex="0"
      role="img"
      [attr.aria-label]="text()"
      [attr.data-tip]="text()">?</span>
  `,
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      vertical-align: middle;
      margin: 0 4px;
      line-height: 1;
    }

    .hint {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      width: 16px;
      height: 16px;
      border: 1.5px solid #8a8f98;
      border-radius: 50%;
      background: transparent;
      color: #8a8f98;
      font-size: 11px;
      font-weight: 600;
      font-family: inherit;
      line-height: 1;
      cursor: help;
      user-select: none;
      transition: color .15s, border-color .15s, background .15s;
    }

    .hint:hover,
    .hint:focus-visible {
      color: #fff;
      background: #4a5160;
      border-color: #4a5160;
      outline: none;
    }

    .hint::after {
      content: attr(data-tip);
      position: absolute;
      bottom: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%);
      width: max-content;
      max-width: 260px;
      padding: 6px 10px;
      border-radius: 4px;
      background: #2b2f38;
      color: #fff;
      font-size: 12px;
      font-weight: 400;
      line-height: 1.4;
      text-align: left;
      white-space: normal;
      opacity: 0;
      pointer-events: none;
      transition: opacity .15s;
      z-index: 100;
    }

    .hint:hover::after,
    .hint:focus-visible::after { opacity: 1; }
  `]
})
export class HelpHintComponent {
  text = input.required<string>();
}