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

  it('should show the recommendation with author and role', () => {
    expect(element.querySelectorAll('.testimonials__card').length).toBe(1);
    expect(element.querySelector('blockquote')?.textContent).toContain('Developer Akademie');
    expect(element.querySelector('figcaption')?.textContent).toContain('Richard Loesener');
    expect(element.querySelector('figcaption')?.textContent).toContain('Team partner');
  });

  it('should show the portrait in the circle', () => {
    const photo = element.querySelector<HTMLImageElement>('.testimonials__photo');
    expect(photo?.getAttribute('src')).toContain('testimonial-richard-loesener.webp');
  });

  it('should hide the arrows while there is only one recommendation', () => {
    expect(element.querySelector('.testimonials__controls')).toBeNull();
  });
});
