import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslationService } from '../../core/services/translation.service';
import { Testimonials } from './testimonials';

describe('Testimonials', () => {
  let fixture: ComponentFixture<Testimonials>;
  let element: HTMLElement;
  const activeCard = () => element.querySelector('.testimonials__card--active');
  const activeDot = () =>
    Array.from(element.querySelectorAll('.testimonials__dot')).findIndex(
      (dot) => dot.getAttribute('aria-current') === 'true',
    );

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

  it('should render every recommendation but show only one', () => {
    expect(element.querySelectorAll('.testimonials__card').length).toBe(4);
    expect(element.querySelectorAll('.testimonials__card--active').length).toBe(1);
    expect(element.querySelectorAll('.testimonials__card[aria-hidden="true"]').length).toBe(3);
  });

  it('should show the first recommendation with author and role', () => {
    expect(activeCard()?.querySelector('blockquote')?.textContent).toContain('Developer Akademie');
    expect(activeCard()?.querySelector('figcaption')?.textContent).toContain('Richard Loesener');
    expect(activeCard()?.querySelector('figcaption')?.textContent).toContain('Team partner');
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
    expect(activeCard()?.textContent).toContain('Sebastian Dymarz');
    expect(activeDot()).toBe(1);
    previous.click();
    previous.click();
    await fixture.whenStable();
    expect(activeCard()?.textContent).toContain('Nick Balzer');
    next.click();
    await fixture.whenStable();
    expect(activeCard()?.textContent).toContain('Richard Loesener');
  });

  it('should jump to a recommendation with the dots', async () => {
    element.querySelectorAll<HTMLButtonElement>('.testimonials__dot')[2].click();
    await fixture.whenStable();
    expect(activeCard()?.textContent).toContain('Simon Wilmink');
    expect(activeDot()).toBe(2);
  });
});
