import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { ProjectSwitch } from './layout/project-switch/project-switch';

/** Root component that holds the page shell. */
@Component({
  imports: [RouterOutlet, Header, Footer, ProjectSwitch],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
