import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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

  it('should link to the legal notice and the privacy policy', () => {
    const links = element.querySelectorAll<HTMLAnchorElement>('.footer__link');
    expect(links.length).toBe(2);
    expect(links[0].getAttribute('href')).toBe('/impressum');
    expect(links[1].getAttribute('href')).toBe('/datenschutz');
  });

  it('should link only GitHub and LinkedIn', () => {
    const socials = element.querySelectorAll<HTMLAnchorElement>('.footer__social');
    expect(socials.length).toBe(2);
    socials.forEach((social) => expect(social.href.startsWith('https://')).toBe(true));
  });

  it('should show the copyright with the name', () => {
    expect(element.querySelector('.footer__copyright')?.textContent).toContain('Denis Bode');
  });
});
