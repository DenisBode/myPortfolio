import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../../core/data/profile';
import { SocialLinkKey } from '../../core/i18n/translations.model';
import { TranslationService } from '../../core/services/translation.service';

/** An external profile link shown in the footer. */
interface FooterSocial {
  key: SocialLinkKey;
  href: string;
  icon: string;
}

/** Page footer with copyright, social profiles and the legal links. */
@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly texts = inject(TranslationService).texts;
  protected readonly name = PROFILE.name;
  protected readonly year = new Date().getFullYear();
  protected readonly socials: FooterSocial[] = [
    { key: 'github', href: PROFILE.githubUrl, icon: 'assets/icons/github.svg' },
    { key: 'linkedin', href: PROFILE.linkedinUrl, icon: 'assets/icons/linkedin.svg' },
  ];
}
