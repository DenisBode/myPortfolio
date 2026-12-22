import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../core/directives/reveal';
import { TranslationService } from '../../core/services/translation.service';

/** A technology shown as a tile with its logo. */
interface Skill {
  name: string;
  icon: string;
}

/** Section that lists the technologies the developer works with. */
@Component({
  selector: 'app-skills',
  imports: [Reveal, RouterLink],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly texts = inject(TranslationService).texts;
  protected readonly skills: Skill[] = [
    { name: 'HTML', icon: 'assets/icons/html.svg' },
    { name: 'CSS', icon: 'assets/icons/css.svg' },
    { name: 'JavaScript', icon: 'assets/icons/javascript.svg' },
    { name: 'TypeScript', icon: 'assets/icons/typescript.svg' },
    { name: 'Angular', icon: 'assets/icons/angular.svg' },
    { name: 'Git', icon: 'assets/icons/git.svg' },
    { name: 'GitHub', icon: 'assets/icons/github.svg' },
    { name: 'REST-API', icon: 'assets/icons/rest-api.svg' },
    { name: 'Firebase', icon: 'assets/icons/firebase.svg' },
    { name: 'Supabase', icon: 'assets/icons/supabase.svg' },
    { name: 'WordPress', icon: 'assets/icons/wordpress.svg' },
    { name: 'PHP', icon: 'assets/icons/php.svg' },
    { name: 'Scrum', icon: 'assets/icons/scrum.svg' },
    { name: 'Material Design', icon: 'assets/icons/material-design.svg' },
  ];
  /** Technologies shown in the bubble of the learning tile. */
  protected readonly learning: Skill[] = [
    { name: 'Python', icon: 'assets/icons/python.svg' },
    { name: 'Docker', icon: 'assets/icons/docker.svg' },
    { name: 'C#', icon: 'assets/icons/csharp.svg' },
  ];
}
