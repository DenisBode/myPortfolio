import { Component, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';

/** Section that introduces the person behind the portfolio. */
@Component({
  selector: 'app-about-me',
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss',
})
export class AboutMe {
  protected readonly texts = inject(TranslationService).texts;
}
