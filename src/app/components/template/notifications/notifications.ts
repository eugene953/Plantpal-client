// notifications.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NotificationService, Notification } from '../../../service/notification.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [RouterModule, DatePipe, CommonModule, AsyncPipe],
  template: `
    <div class="notifications-container">
      <h1>Notifications</h1>
      <p class="subtitle">Stay updated with real-time alerts about your plants.</p>

      <section class="notifications-list">
        <div class="notification-card" *ngFor="let notification of notifications$ | async">
          <div class="notification-icon">🔔</div>
          <div class="notification-content">
            <p class="message">{{ notification.message }}</p>
            <span class="date">{{ notification.createdAt | date:'short' }}</span>
          </div>
        </div>

        <p *ngIf="(notifications$ | async)?.length === 0">No notifications available.</p>
      </section>
    </div>
  `,
  styleUrls: ['./notifications.css']
})
export class NotificationsComponent implements OnInit {
  notifications$!: NotificationService['notifications$'];

  constructor(private notificationService: NotificationService) {}

  ngOnInit() {
    // Initialize observable after service is available
    this.notifications$ = this.notificationService.notifications$;
  }
}
