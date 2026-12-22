import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../../core/data/profile';
import { SocialLinkKey } from '../../core/i18n/translations.model';
import { TranslationService } from '../../core/services/translation.service';
import { Logo } from '../logo/logo';

/** A profile or mail link shown in the footer. */
interface FooterSocial {
  key: SocialLinkKey;
  href: string;
  icon: string;
  isExternal: boolean;
}

/** Page footer with copyright, social profiles and the legal links. */
@Component({
  selector: 'app-footer',
  imports: [RouterLink, Logo],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly texts = inject(TranslationService).texts;
  protected readonly name = PROFILE.name;
  protected readonly year = new Date().getFullYear();
  protected readonly socials: FooterSocial[] = [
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
