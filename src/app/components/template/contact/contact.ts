import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
    <section class="contact">
      <div class="container">
        <div class="contact-info">
          <h2>Contact Us</h2>
          <p>We’d love to hear from you! Reach out to us with any questions or suggestions.</p>
          <div class="details">
            <p><strong>Email:</strong> support@plantpal.com</p>
            <p><strong>Phone:</strong> +237 678697513</p>
            <p><strong>Address:</strong> Douala Cameroon</p>
          </div>
          <div class="social-icons">
            <a href="#"><img src="/facebook.png" alt="Facebook" /></a>
            <a href="#"><img src="/twitter.png" alt="Twitter" /></a>
            <a href="#"><img src="/instagram.png" alt="Instagram" /></a>
          </div>
        </div>

        <div class="contact-form">
          <h2>Send a Message</h2>
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./contact.css']
})
export class ContactComponent {}
