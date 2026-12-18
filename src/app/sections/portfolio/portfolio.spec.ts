import { TestBed } from '@angular/core/testing';
import { TranslationService } from '../../core/services/translation.service';
import { Portfolio } from './portfolio';

describe('Portfolio', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Portfolio] }).compileComponents();
    TestBed.inject(TranslationService).setLanguage('en');
    const fixture = TestBed.createComponent(Portfolio);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should use the id the navigation links to', () => {
    expect(element.querySelector('#portfolio')).toBeTruthy();
  });

  it('should show the heading', () => {
    expect(element.querySelector('h2')?.textContent).toContain('Portfolio');
  });

  it('should show a card for every project', () => {
    expect(element.querySelectorAll('.portfolio__card').length).toBe(4);
  });

  it('should link every project to live demo and GitHub', () => {
    const links = element.querySelectorAll<HTMLAnchorElement>('.portfolio__link');
    expect(links.length).toBe(8);
    links.forEach((link) => expect(link.href.startsWith('https://')).toBe(true));
  });
});
