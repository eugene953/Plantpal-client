import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="container">
        <!-- About Section -->
        <div class="footer-section about">
          <h3>PlantPal</h3>
          <p>
            PlantPal helps you manage your indoor plants effortlessly. Track watering schedules, get reminders, and keep your plants healthy!
          </p>
        </div>

        <!-- Quick Links -->
        <div class="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#howitworks">How It Works</a></li>
            <li><a href="#plants">Plants</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="footer-section contact">
          <h3>Contact</h3>
          <p>Email: support@plantpal.com</p>
          <p>Phone: +237 678697513</p>
        </div>

        <!-- Social Media -->
        <div class="footer-section social">
          <h3 class="social-header">Follow Us</h3>
          <div class="social-icons">
            <a href="#"><img src="/facebook.png" alt="Facebook" /></a>
            <a href="#"><img src="/twitter.png" alt="Twitter" /></a>
            <a href="#"><img src="/instagram.png" alt="Instagram" /></a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2025 PlantPal. All rights reserved.</p>
      </div>
    </footer>
  `,
  styleUrls: ['./footer.css']
})
export class FooterComponent {}
