import { Component, OnInit } from '@angular/core';
import { ButtonComponent } from '../../atoms/button/button.component';
import { Router } from '@angular/router';
import { CommonModule, ViewportScroller } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { LoginService } from '../../../service/login.services';
import { NotificationService } from '../../../service/notification.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ButtonComponent, MatIconModule, CommonModule],
  template: `
<nav class="navbar">
  <div class="container">
    <div class="logo">
      <img src="/logo.png" alt="logo" />
    </div>

    <button class="hamburger" (click)="toggleMenu()">☰</button>

    <div class="links" [class.active]="isMenuOpen">
      <a href="/#"  *ngIf="!isLoggedIn" (click)="scrollToSection($event, 'home')">Home</a>
      <a href="#howitworks" *ngIf="!isLoggedIn" (click)="scrollToSection($event, 'howitworks')">How It Works</a>
      <a href="/#plants"  *ngIf="!isLoggedIn" (click)="scrollToSection($event, 'plants')">Plants</a>
      <a href="/#contact" *ngIf="!isLoggedIn" (click)="scrollToSection($event, 'contact')">Contact</a>

      <div class="notify" *ngIf="isLoggedIn">
  <img src="/notify.png" alt="notification" class="notification-btn" (click)="goToNotifications()" />
  <span *ngIf="unreadCount > 0" class="badge">{{ unreadCount }}</span>
</div>


      <app-button *ngIf="!isLoggedIn" label="Login" (click)="login()"></app-button>
      <app-button *ngIf="!isLoggedIn" label="Signup" (click)="signup()"></app-button>
      <app-button *ngIf="isLoggedIn" label="Logout" (click)="logout()"></app-button>
    </div>
  </div>
</nav>
  `,
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isMenuOpen = false;
  isLoggedIn = false;
   unreadCount = 0;

  constructor(
    private router: Router,
    private viewportScroller: ViewportScroller,
    private loginService: LoginService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
  this.loginService.isLoggedIn$.subscribe(status => {
    this.isLoggedIn = status;

    if (status) {
      const userId = Number(localStorage.getItem('userId'));
      if (userId) this.notificationService.connect(userId);

      this.notificationService.notifications$.subscribe(notifs => {
        // notifications still update normally
      });

      this.notificationService.unreadCount$.subscribe(count => {
        this.unreadCount = count;
      });
    } else {
      this.unreadCount = 0;
    }
  });
}

  toggleMenu() {this.isMenuOpen = !this.isMenuOpen;}

  scrollToSection(event: Event, sectionId: string) {
    event.preventDefault();
    this.viewportScroller.scrollToAnchor(sectionId);
    this.isMenuOpen = false;
  }

  goToNotifications() {
  this.router.navigate(['/dashboard/notifications']);
  this.isMenuOpen = false; // close menu if mobile
  this.notificationService.clearUnreadCount();
}

  login() {
    this.router.navigate(['/login']);
    this.isMenuOpen = false;
  }

  signup() {
    this.router.navigate(['/signup']);
    this.isMenuOpen = false;
  }

  logout() {
    this.loginService.logout(); // updates login state automatically
    this.router.navigate(['/']);
    this.isMenuOpen = false;
  }
}
