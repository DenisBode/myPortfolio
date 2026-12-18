import { Component } from '@angular/core';
import { PROFILE } from '../../core/data/profile';

/** Privacy policy (Datenschutzerklärung) of the portfolio. */
@Component({
  selector: 'app-privacy',
  templateUrl: './privacy.html',
})
export class Privacy {
  protected readonly profile = PROFILE;
}
