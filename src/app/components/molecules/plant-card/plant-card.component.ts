import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-plant-card',
  standalone: true,
  template: `
    <div class="plant-card">
      <img [src]="image" alt="{{ name }}" />
      <h3>{{ name }}</h3>
      <p>{{ species }}</p>
      <p>Water: {{ wateringAmount }}L every {{ frequency }} days</p>
    </div>
  `,
  styleUrls: ['./plant-card.component.css']
})
export class PlantCardComponent {
  @Input() name = '';
  @Input() species = '';
  @Input() image = '';
  @Input() wateringAmount = 1;
  @Input() frequency = 3;
}
