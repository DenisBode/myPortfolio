import { Component, inject } from '@angular/core';
import { PROFILE } from '../../core/data/profile';
import { TranslationService } from '../../core/services/translation.service';

/** Privacy policy (Datenschutzerklärung) of the portfolio, in German and English. */
@Component({
  selector: 'app-privacy',
  templateUrl: './privacy.html',
})
export class Privacy {
  protected readonly profile = PROFILE;
  protected readonly language = inject(TranslationService).language;
}
