import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { ContactFocusService } from '../../core/services/contact-focus.service';
import { TranslationService } from '../../core/services/translation.service';
import { Footer } from './footer';

describe('Footer', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([])],
    }).compileComponents();
    TestBed.inject(TranslationService).setLanguage('en');
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should link to the legal notice, as in the design', () => {
    const links = element.querySelectorAll<HTMLAnchorElement>('.footer__link');
    expect(links.length).toBe(1);
    expect(links[0].getAttribute('href')).toBe('/impressum');
  });

  it('should link only GitHub, e-mail and LinkedIn', () => {
    const socials = Array.from(element.querySelectorAll<HTMLAnchorElement>('.footer__social'));
    expect(socials.length).toBe(3);
    const external = socials.filter((social) => social.target === '_blank');
    expect(external.length).toBe(2);
    external.forEach((social) => expect(social.href.startsWith('https://')).toBe(true));
  });

  it('should lead the e-mail link to the contact form, not to a mail program', () => {
    const goToForm = vi.spyOn(TestBed.inject(ContactFocusService), 'goToForm').mockResolvedValue();
    const mail = element.querySelectorAll<HTMLAnchorElement>('.footer__social')[1];
    expect(mail.getAttribute('href')).toBe('/#contact');
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    mail.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(true);
    expect(goToForm).toHaveBeenCalledOnce();
  });

  it('should leave the profile links alone', () => {
    const goToForm = vi.spyOn(TestBed.inject(ContactFocusService), 'goToForm').mockResolvedValue();
    const github = element.querySelectorAll<HTMLAnchorElement>('.footer__social')[0];
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    github.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(false);
    expect(goToForm).not.toHaveBeenCalled();
  });

  it('should show the copyright with the name', () => {
    expect(element.querySelector('.footer__copyright')?.textContent).toContain('Denis Bode');
  });
});
