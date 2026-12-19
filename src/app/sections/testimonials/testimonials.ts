import { Component, inject } from '@angular/core';
import { TESTIMONIALS } from '../../core/data/testimonials';
import { Reveal } from '../../core/directives/reveal';
import { TranslationService } from '../../core/services/translation.service';

/** Section with recommendations of people the author worked with. */
@Component({
  selector: 'app-testimonials',
  imports: [Reveal],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  protected readonly texts = inject(TranslationService).texts;
  protected readonly testimonials = TESTIMONIALS;
}
