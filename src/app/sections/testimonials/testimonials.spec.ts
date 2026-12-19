import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslationService } from '../../core/services/translation.service';
import { Testimonials } from './testimonials';

describe('Testimonials', () => {
  let fixture: ComponentFixture<Testimonials>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Testimonials] }).compileComponents();
    TestBed.inject(TranslationService).setLanguage('en');
    fixture = TestBed.createComponent(Testimonials);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should have a heading for assistive technology', () => {
    expect(element.querySelector('h2')?.textContent).toContain('Testimonials');
  });

  it('should show a card with a quote for every recommendation', () => {
    expect(element.querySelectorAll('.testimonials__card').length).toBe(4);
    expect(element.querySelectorAll('blockquote').length).toBe(4);
  });

  it('should show author and role below the quote', () => {
    expect(element.querySelector('figcaption')?.textContent).toContain('Team partner');
  });
});
