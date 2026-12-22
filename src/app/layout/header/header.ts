import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language, NavigationLinkKey } from '../../core/i18n/translations.model';
import { ProjectVisibilityService } from '../../core/services/project-visibility.service';
import { TranslationService } from '../../core/services/translation.service';
import { Logo } from '../logo/logo';

/** A link of the main navigation that scrolls to a section. */
interface NavigationLink {
  key: NavigationLinkKey;
  fragment: string;
  /** Only shown in the mobile menu. */
  isMobileOnly?: boolean;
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
  private readonly projectVisibility = inject(ProjectVisibilityService);
  protected readonly isMenuOpen = signal<boolean>(false);
  protected readonly languages: Language[] = ['de', 'en'];
  protected readonly links: NavigationLink[] = [
    { key: 'aboutMe', fragment: 'about-me' },
    { key: 'skills', fragment: 'skills' },
    { key: 'portfolio', fragment: 'portfolio' },
    { key: 'contact', fragment: 'contact', isMobileOnly: true },
  ];

  /** Opens the mobile menu if it is closed and closes it otherwise. */
  protected toggleMenu(): void {
    this.isMenuOpen.update((isOpen: boolean) => !isOpen);
  }

  /** Closes the mobile menu and counts the click for the hidden project menu. */
  protected onLogoClick(): void {
    this.closeMenu();
    this.projectVisibility.registerLogoClick();
  }

  /** Closes the mobile menu. */
  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
