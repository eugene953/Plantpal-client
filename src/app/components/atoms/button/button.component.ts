import { Component, Input } from '@angular/core'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [ngStyle]="customStyle"
      [ngClass]="className"
      (click)="handleClick()"
    >
      {{ label }}
    </button>
  `,
  styleUrls: ['./button.component.css']
})
export class ButtonComponent {
  @Input() label = 'Click';
  @Input() className: string | string[] = 'btn'; // default class
  @Input() onClick?: () => void;

  /** Pass a style object to customize the button */
  @Input() customStyle: { [key: string]: string } = {};

  handleClick() {
    if (this.onClick) this.onClick();
  }
}
