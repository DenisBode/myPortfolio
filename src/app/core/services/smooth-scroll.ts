import { inject } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';

/** Attribute on the html element that switches on soft scrolling, see _reset.scss. */
const SMOOTH_ATTRIBUTE = 'data-smooth-scroll';

/**
 * Lets links to a section scroll softly, but not the jump to the top of another page.
 * The attribute is set while the address has a fragment such as "#skills".
 */
export function initSmoothScroll(): void {
  inject(Router).events.subscribe((event) => {
    if (!(event instanceof NavigationStart)) return;
    document.documentElement.toggleAttribute(SMOOTH_ATTRIBUTE, event.url.includes('#'));
  });
}
