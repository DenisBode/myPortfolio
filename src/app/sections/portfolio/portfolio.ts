import { Component, inject } from '@angular/core';
import { PROJECTS } from '../../core/data/projects';
import { TranslationService } from '../../core/services/translation.service';

/** Section that presents the projects as cards with live and GitHub links. */
@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
})
export class Portfolio {
  protected readonly texts = inject(TranslationService).texts;
  protected readonly projects = PROJECTS;
}
