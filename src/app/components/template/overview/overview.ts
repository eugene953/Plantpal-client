import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="overview-container">
      <h1>Dashboard Overview</h1>
      <p class="subtitle">Welcome back! Manage your plants, check watering schedules, and track notifications here.</p>

      <!-- Quick Actions -->
      <section class="quick-actions">
        <h2>Quick Actions</h2>
        <div class="actions-grid">
          <button (click)="goToAddplant()" class="action-btn primary">➕ Add New Plant</button>
          <button  (click)="goToNotification()" class="action-btn">🔔 View Notifications</button>
          <button  (click)="goToWatering()"  class="action-btn">💧 Watering History</button>
        </div>
      </section>

      <!-- Filters -->
      <section class="filters">
        <h2>Filters</h2>
        <div class="filter-tags">
          <span class="filter active">All Plants</span>
          <span class="filter">Watering Due Today</span>
          <span class="filter">Low Water Level</span>
          <span class="filter">Recently Added</span>
        </div>
      </section>
    </div>
  `,
  styleUrls: ['./overview.css']
})
export class OverviewComponent {
constructor(private router: Router) {}

 goToAddplant() {
  this.router.navigate(['dashboard/addplant']);
}

goToNotification() {
  this.router.navigate(['/dashboard/notifications']);
}

goToWatering() {
  this.router.navigate(['/dashboard/watering-history']);
}
}


// { path: 'myplants', component: MyPlantsComponent },
//      { path: 'notifications', component: NotificationsComponent },
//      { path: 'watering-history', component: WateringHistoryComponent },