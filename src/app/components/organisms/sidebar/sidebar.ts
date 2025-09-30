import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="sidebar">

      <ul>
        <li routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
          <a [routerLink]="['/dashboard']">Dashboard</a>
        </li>
        <li routerLinkActive="active">
          <a [routerLink]="['/dashboard/myplants']">My Plants</a>
        </li>
        <li routerLinkActive="active">
          <a [routerLink]="['/dashboard/notifications']">Notifications</a>
        </li>
        <li routerLinkActive="active">
          <a [routerLink]="['/dashboard/watering-history']">Watering History</a>
        </li>
      </ul>
    </div>
  `,
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {}
