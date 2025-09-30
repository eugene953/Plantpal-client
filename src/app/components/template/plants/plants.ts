import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-plants',
  standalone: true,
  imports: [RouterModule, CommonModule],
  template: `
    <div class="plants-container">
      <div class="plants-header">
        <h1>Explore Plants</h1>
        <p class="subtitle">Discover, manage, and learn more about the plants in your collection.</p>
      </div>

      <div class="plants-grid">
        <div class="plant-card" *ngFor="let plant of plants">
          <div class="plant-image">
            <img [src]="plant.image" [alt]="plant.name" />
          </div>
          <div class="plant-info">
            <h2>{{ plant.name }}</h2>
            <p>{{ plant.species }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./plants.css'],
})
export class PlantsComponent {
  plants = [
    { name: 'Aloe Vera', species: 'Aloe', image: '/Alo-vera.png' },
    { name: 'Fiddle Leaf', species: 'Ficus lyrata', image: '/Fiddle-leaf.jpg' },
    { name: 'Snake Plant', species: 'Sansevieria', image: '/snake-plant.jpg' },
    { name: 'Peace Lily', species: 'Spathiphyllum', image: '/peace-lily.jpg' },
    { name: 'Fern', species: 'Boston Fern', image: '/fern.jpg' },
    { name: 'Rubber Plant', species: 'Ficus elastica', image: '/rubber-plant.jpg' },
    { name: 'Cactus', species: 'Echinopsis', image: '/cactus.jpg' },
    { name: 'Pothos', species: 'Epipremnum aureum', image: '/pothos.jpg' },
   
  ];
}
