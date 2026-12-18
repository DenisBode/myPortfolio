import { Component } from '@angular/core';
import { PROFILE } from '../../core/data/profile';

/** Legal notice (Impressum) of the portfolio. */
@Component({
  selector: 'app-legal-notice',
  templateUrl: './legal-notice.html',
})
export class LegalNotice {
  protected readonly profile = PROFILE;
}
