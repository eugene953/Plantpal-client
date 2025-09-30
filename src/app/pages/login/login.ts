import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputComponent } from '../../components/atoms/input/input.component';
import { ButtonComponent } from '../../components/atoms/button/button.component';
import { Router } from '@angular/router';
import { LoginService } from '../../service/login.services';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  template: `
    <section class="auth">
      <div class="auth-container">
        <h2>Login</h2>
        
        <form class="signup-form" (ngSubmit)="loginUser()">
          <input placeholder="Email" type="email" [(ngModel)]="email" name="email" required />
          <input placeholder="Password" type="password" [(ngModel)]="password" name="password" required />
          <button type="submit" class="btn-submit">Login</button>
        </form>

        <p class="redirect">
          Don't have an account?
          <a (click)="goToSignup()" style="cursor:pointer">Sign Up</a>
        </p>
      </div>
    </section>
  `,
  styleUrls: ['./auth.css']
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private router: Router, private loginService: LoginService) {}

  loginUser() {
    if (!this.email || !this.password) {
      alert('Please enter email and password.');
      return;
    }

    // Use the new login method from LoginService
    this.loginService.login(this.email, this.password).subscribe({
      next: (res) => {

         // Save token and userId
       localStorage.setItem('token', res.token);
      localStorage.setItem('userId', res.user.id.toString());
      localStorage.setItem('name', res.user.name); 

        alert('Login successful!');
        this.router.navigate(['/dashboard']); // redirect after login
        // Navbar will automatically update because the service BehaviorSubject is updated
      },
      error: (err) => {
        console.error(err);
        if (err.status === 400 || err.status === 401) {
          alert(err.error?.message || 'Invalid credentials!');
        } else {
          alert('Login failed. Please try again.');
        }
      }
    });
  }

  goToSignup() {
    this.router.navigate(['/signup']);
  }
}
