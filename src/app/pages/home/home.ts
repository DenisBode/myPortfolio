import { Component } from '@angular/core';
import { Hero } from '../../sections/hero/hero';

/** Start page that stacks all sections of the portfolio. */
@Component({
  selector: 'app-home',
  imports: [Hero],
  templateUrl: './home.html',
})
export class Home {}
