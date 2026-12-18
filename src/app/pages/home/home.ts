import { Component } from '@angular/core';
import { AboutMe } from '../../sections/about-me/about-me';
import { Hero } from '../../sections/hero/hero';

/** Start page that stacks all sections of the portfolio. */
@Component({
  selector: 'app-home',
  imports: [Hero, AboutMe],
  templateUrl: './home.html',
})
export class Home {}
