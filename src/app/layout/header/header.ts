import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language, NavigationLinkKey } from '../../core/i18n/translations.model';
import { TranslationService } from '../../core/services/translation.service';
import { Logo } from '../logo/logo';

/** A link of the main navigation that scrolls to a section. */
interface NavigationLink {
  key: NavigationLinkKey;
  fragment: string;
}

/** Page header with logo, main navigation and language switch. */
@Component({
  selector: 'app-header',
  imports: [RouterLink, Logo],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: { '(document:keydown.escape)': 'closeMenu()' },
})
export class Header {
  protected readonly translation = inject(TranslationService);
  protected readonly texts = this.translation.texts;
  protected readonly isMenuOpen = signal<boolean>(false);
  protected readonly languages: Language[] = ['de', 'en'];
  protected readonly links: NavigationLink[] = [
    { key: 'aboutMe', fragment: 'about-me' },
    { key: 'skills', fragment: 'skills' },
    { key: 'portfolio', fragment: 'portfolio' },
  ];

  /** Opens the mobile menu if it is closed and closes it otherwise. */
  protected toggleMenu(): void {
    this.isMenuOpen.update((isOpen: boolean) => !isOpen);
  }

  /** Closes the mobile menu. */
  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
