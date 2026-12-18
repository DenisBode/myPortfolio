import { Component, inject } from '@angular/core';
import { Reveal } from '../../core/directives/reveal';
import { AboutPointKey } from '../../core/i18n/translations.model';
import { TranslationService } from '../../core/services/translation.service';

/** A short statement with an icon in front of it. */
interface AboutPoint {
  key: AboutPointKey;
  icon: string;
}

/** Section that introduces the person behind the portfolio. */
@Component({
  selector: 'app-about-me',
  imports: [Reveal],
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss',
})
export class AboutMe {
  protected readonly texts = inject(TranslationService).texts;
  protected readonly points: AboutPoint[] = [
    { key: 'location', icon: 'assets/icons/location.svg' },
    { key: 'openness', icon: 'assets/icons/bulb.svg' },
    { key: 'problemSolving', icon: 'assets/icons/puzzle.svg' },
  ];
}
