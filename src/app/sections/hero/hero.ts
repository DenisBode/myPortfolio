import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SocialLinkKey } from '../../core/i18n/translations.model';
import { PROFILE } from '../../core/data/profile';
import { TranslationService } from '../../core/services/translation.service';

/** A social or contact link shown below the hero headline. */
interface SocialLink {
  key: SocialLinkKey;
  href: string;
  icon: string;
  isExternal: boolean;
}

/** First section of the page with portrait, headline and contact links. */
@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly texts = inject(TranslationService).texts;
  protected readonly profile = PROFILE;
  protected readonly socialLinks: SocialLink[] = [
    { key: 'github', href: PROFILE.githubUrl, icon: 'assets/icons/github.svg', isExternal: true },
    {
      key: 'mail',
      href: `mailto:${PROFILE.email}`,
      icon: 'assets/icons/mail.svg',
      isExternal: false,
    },
    {
      key: 'linkedin',
      href: PROFILE.linkedinUrl,
      icon: 'assets/icons/linkedin.svg',
      isExternal: true,
    },
  ];
}
