import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputComponent } from '../../components/atoms/input/input.component';
import { ButtonComponent } from '../../components/atoms/button/button.component';
import { Router } from '@angular/router';
import { SignupService } from '../../service/signup.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="auth">
      <div class="auth-container">
        <h2>Sign Up</h2>
   <form class="signup-form" (ngSubmit)="signup()">
  <input placeholder="Full Name" [(ngModel)]="name" name="name" />
  <input placeholder="Email" type="email" [(ngModel)]="email" name="email" />
  <input placeholder="Password" type="password" [(ngModel)]="password" name="password" />
  <input placeholder="Confirm Password" type="password" [(ngModel)]="confirmPassword" name="confirmPassword" />
  <button type="submit" class="btn-submit">Sign Up</button>
</form>
        <p class="redirect">
          Already have an account? 
          <a (click)="goToLogin()" style="cursor:pointer">Login</a>
        </p>
      </div>
    </section>
  `,
  styleUrls: ['./signup.css'],
})
export class SignupComponent {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  constructor(private router: Router, private signupService: SignupService) {}

  signup() {
    if (this.password !== this.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    this.signupService.registerUser(this.name, this.email, this.password).subscribe({
      next: (res) => {
        alert('User registered successfully!');
        this.router.navigate(['/login']); // redirect after signup
      },
      error: (err) => {
        console.error(err);

         // Show specific message if email is taken
      if (err.status === 400 && err.error?.message === 'Email is already taken') {
        alert('Email is already taken. Please use another email.');
      } else {
        alert(err.error?.message || 'Registration failed!');
      }
      },
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
