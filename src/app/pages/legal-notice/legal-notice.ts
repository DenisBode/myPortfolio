import { Component, inject } from '@angular/core';
import { PROFILE } from '../../core/data/profile';
import { TranslationService } from '../../core/services/translation.service';

/** Legal notice (Impressum) of the portfolio, in German and English. */
@Component({
  selector: 'app-legal-notice',
  templateUrl: './legal-notice.html',
})
export class LegalNotice {
  protected readonly profile = PROFILE;
  protected readonly language = inject(TranslationService).language;
}
