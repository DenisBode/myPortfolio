import { Component } from '@angular/core';
import { AboutMe } from '../../sections/about-me/about-me';
import { Contact } from '../../sections/contact/contact';
import { Hero } from '../../sections/hero/hero';
import { Portfolio } from '../../sections/portfolio/portfolio';
import { Skills } from '../../sections/skills/skills';
import { Testimonials } from '../../sections/testimonials/testimonials';

/** Start page that stacks all sections of the portfolio. */
@Component({
  selector: 'app-home',
  imports: [Hero, AboutMe, Skills, Portfolio, Testimonials, Contact],
  templateUrl: './home.html',
})
export class Home {}
