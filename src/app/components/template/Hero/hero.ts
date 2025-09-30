import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section class="hero">
      <div class="container">
        <!-- Left: Text -->
        <div class="hero-text">
          <h1>Welcome to PlantPal Manager</h1>
          <p class="subtitle">
            Track your plants and never miss watering again! Manage watering schedules, reminders, and plant care all in one place.
          </p>
          <!-- Use click event to navigate -->
          <button class="cta-btn" (click)="goToSignup()">Get Started</button>
        </div>

        <!-- Right: Image -->
        <div class="hero-image">
          <img src="/hero.png" alt="Green Bouquet" />
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./hero.css']
})
export class HeroComponent {
  constructor(private router: Router) {}

  goToSignup() {
    this.router.navigate(['/signup']);
  }
}
