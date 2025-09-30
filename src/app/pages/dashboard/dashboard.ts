import { Component } from '@angular/core';

import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../components/organisms/sidebar/sidebar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [SidebarComponent, RouterModule],
  template: `
    <div class="dashboard-container">
      <!-- Sidebar -->
      <app-sidebar></app-sidebar>

      <!-- Main content -->
      <div class="dashboard-content">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {}
