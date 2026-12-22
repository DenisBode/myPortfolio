import { ViewportScroller } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

const CONTACT_URL = '/#contact';
const FIRST_FIELD_ID = 'contact-name';

/** Takes the visitor to the contact form and puts the cursor into its first field. */
@Injectable({ providedIn: 'root' })
export class ContactFocusService {
  private readonly router = inject(Router);
  private readonly viewportScroller = inject(ViewportScroller);

  /**
   * Scrolls to the contact form, also from the legal pages, and focuses the name field.
   * @returns A promise that resolves when the field has the focus.
   */
  async goToForm(): Promise<void> {
    if (this.router.url === CONTACT_URL) {
      // The router ignores a jump to the address it is already on, so it scrolls here.
      this.viewportScroller.scrollToAnchor('contact');
    } else {
      await this.router.navigate(['/'], { fragment: 'contact' });
    }
    await new Promise<void>((resolve) => setTimeout(resolve));
    document.getElementById(FIRST_FIELD_ID)?.focus({ preventScroll: true });
  }
}
