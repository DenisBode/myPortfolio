import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';
import { Skills } from './skills';

describe('Skills', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Skills], providers: [provideRouter([])] }).compileComponents();
    TestBed.inject(TranslationService).setLanguage('en');
    const fixture = TestBed.createComponent(Skills);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should use the id the navigation links to', () => {
    expect(element.querySelector('#skills')).toBeTruthy();
  });

  it('should show the heading', () => {
    expect(element.querySelector('h2')?.textContent).toContain('Skills');
  });

  it('should show a tile with icon and name for every skill', () => {
    const items = element.querySelectorAll('.skills__item');
    expect(items.length).toBe(14);
    expect(element.querySelectorAll('.skills__icon').length).toBe(14);
  });

  it('should offer a button that leads to the contact section', () => {
    const button = element.querySelector('.skills__button');
    expect(button?.textContent).toContain('Get in touch');
  });
});
