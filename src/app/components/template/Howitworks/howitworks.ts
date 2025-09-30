import { Component } from '@angular/core';

@Component({
  selector: 'app-howitworks',
  standalone: true,
  template: `
    <section class="how-it-works">
      <div class="container">
        <h2>How It Works</h2>
        <p class="subtitle">
          Manage your indoor plants effortlessly with PlantPal
        </p>
        <div class="steps">
          <div class="step">
            <div class="icon">🌱</div>
            <h3>Step 1: Add Your Plant</h3>
            <p>Choose your plant from the library or add a custom one to start tracking.</p>
          </div>
          <div class="step">
            <div class="icon">⏰</div>
            <h3>Step 2: Set Watering Schedule</h3>
            <p>Define how often and how much water your plant needs.</p>
          </div>
          <div class="step">
            <div class="icon">🔔</div>
            <h3>Step 3: Receive Notifications</h3>
            <p>Get timely reminders so your plants are never neglected.</p>
          </div>
          <div class="step">
            <div class="icon">💧</div>
            <h3>Step 4: Mark as Watered</h3>
            <p>Update your plant’s status to keep track of completed tasks.</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./howitworks.css']
})
export class HowItWorksComponent {}
