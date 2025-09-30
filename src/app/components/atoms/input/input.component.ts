import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `<input [type]="type" [placeholder]="placeholder" [(ngModel)]="value" />`,
  styleUrls: ['./input.component.css']
})
export class InputComponent {
  @Input() type = 'text';
  @Input() placeholder = '';
  @Input() value: string = '';
}
