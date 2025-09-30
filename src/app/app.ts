import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./components/organisms/navbar/navbar.component";
import { LandingPageComponent } from "./pages/landing-page/landing-page";
import { CommonModule } from '@angular/common';
import { FooterComponent } from './components/template/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent,CommonModule,FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <main>
      <router-outlet></router-outlet>
    </main>
     <app-footer></app-footer>
  `,

  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-angular-app');
}
