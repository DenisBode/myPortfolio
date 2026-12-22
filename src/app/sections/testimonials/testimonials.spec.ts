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

  it('should switch with the arrows and wrap around', async () => {
    const [previous, next] = Array.from(
      element.querySelectorAll<HTMLButtonElement>('.testimonials__arrow'),
    );
    next.click();
    await fixture.whenStable();
    expect(element.querySelector('figcaption')?.textContent).toContain('Sebastian Dymarz');
    expect(element.querySelector('.testimonials__counter')?.textContent).toContain('2 / 2');
    next.click();
    await fixture.whenStable();
    expect(element.querySelector('figcaption')?.textContent).toContain('Richard Loesener');
    previous.click();
    await fixture.whenStable();
    expect(element.querySelector('figcaption')?.textContent).toContain('Sebastian Dymarz');
  });

  it('should jump to a recommendation with the dots', async () => {
    element.querySelectorAll<HTMLButtonElement>('.testimonials__dot')[1].click();
    await fixture.whenStable();
    expect(element.querySelector('.testimonials__counter')?.textContent).toContain('2 / 2');
  });
});
