import { ViewportScroller } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

const CONTACT_URL = '/#contact';
const FIRST_FIELD_ID = 'contact-name';

/** Takes the visitor to the contact form and puts the cursor into its first field. */
@Injectable({ providedIn: 'root' })
export class ContactFocusService {
  /** Counts the requests to empty the form. The form clears itself whenever it grows. */
  readonly clearRequests = signal(0);
  private readonly router = inject(Router);
  private readonly viewportScroller = inject(ViewportScroller);

  /** Asks the contact form to empty itself, so that no old errors or messages stand in it. */
  requestClear(): void {
    this.clearRequests.update((count) => count + 1);
  }

  /**
   * Empties the form, scrolls to it, also from the legal pages, and focuses the name field.
   * @returns A promise that resolves when the field has the focus.
   */
  async goToForm(): Promise<void> {
    this.requestClear();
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
