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
    const author = () => element.querySelector('figcaption')?.textContent;
    next.click();
    await fixture.whenStable();
    expect(author()).toContain('Sebastian Dymarz');
    expect(element.querySelector('.testimonials__counter')?.textContent).toContain('2 / 3');
    previous.click();
    previous.click();
    await fixture.whenStable();
    expect(author()).toContain('Simon Wilmink');
    next.click();
    await fixture.whenStable();
    expect(author()).toContain('Richard Loesener');
  });

  it('should jump to a recommendation with the dots', async () => {
    element.querySelectorAll<HTMLButtonElement>('.testimonials__dot')[2].click();
    await fixture.whenStable();
    expect(element.querySelector('.testimonials__counter')?.textContent).toContain('3 / 3');
  });
});
