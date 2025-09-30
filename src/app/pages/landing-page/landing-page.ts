import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/organisms/navbar/navbar.component';
import { HeroComponent } from '../../components/template/Hero/hero';
import { HowItWorksComponent } from '../../components/template/Howitworks/howitworks';
import { FooterComponent } from '../../components/template/footer/footer';
import { ContactComponent } from '../../components/template/contact/contact';
import { RouterModule } from '@angular/router';
import { PlantsComponent } from '../../components/template/plants/plants';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [HeroComponent,HowItWorksComponent,ContactComponent,RouterModule,PlantsComponent],
  template: `
    <section id="home">
   <app-hero></app-hero>
    </section>
 <section id="howitworks">
   <app-howitworks></app-howitworks>
    </section>
    <section id="plants">
    <app-plants></app-plants>
    </section>
    <section id="contact" >
     <app-contact></app-contact>
    </section>

    
  `,
  styleUrls: ['./landing-page.css']
})
export class LandingPageComponent {}
