import { TestBed } from '@angular/core/testing';
import { TranslationService } from '../../core/services/translation.service';
import { AboutMe } from './about-me';

describe('AboutMe', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AboutMe] }).compileComponents();
    TestBed.inject(TranslationService).setLanguage('en');
    const fixture = TestBed.createComponent(AboutMe);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should use the id the navigation links to', () => {
    expect(element.querySelector('#about-me')).toBeTruthy();
  });

  it('should show the intro text', () => {
    expect(element.querySelector('.about-me__intro')?.textContent).toContain('Denis Bode');
  });

  it('should show three points with an icon each', () => {
    expect(element.querySelectorAll('.about-me__point').length).toBe(3);
    expect(element.querySelectorAll('.about-me__icon').length).toBe(3);
  });

  it('should show the portrait with alt text', () => {
    const portrait = element.querySelector('.about-me__portrait');
    expect(portrait?.getAttribute('alt')).toBeTruthy();
  });

  it('should show the heading', () => {
    expect(element.querySelector('h2')?.textContent).toContain('About me');
  });
});
