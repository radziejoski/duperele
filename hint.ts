import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule, TooltipPosition } from '@angular/material/tooltip';

@Component({
  selector: 'app-help-hint',
  standalone: true,
  imports: [MatIconModule, MatTooltipModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-icon
      class="help-icon"
      [matTooltip]="text()"
      [matTooltipPosition]="position()"
      [matTooltipShowDelay]="200"
      tabindex="0"
      role="img"
      [attr.aria-label]="text()">
      help_outline
    </mat-icon>
  `,
  styles: [`
    :host { display: inline-flex; vertical-align: middle; }
    .help-icon {
      cursor: help;
      font-size: 18px;
      width: 18px;
      height: 18px;
      color: #888;
    }
    .help-icon:hover,
    .help-icon:focus { color: #333; }
  `]
})
export class HelpHintComponent {
  text = input.required<string>();
  position = input<TooltipPosition>('above');
}


// <label>NIP <app-help-hint text="Numer NIP bez myślników" /></label>

// <label>
//   Hasło
//   <app-help-hint text="Min. 8 znaków, jedna cyfra" position="right" />
// </label>