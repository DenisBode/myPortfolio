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

  it('should show only one recommendation at a time', () => {
    expect(element.querySelectorAll('.testimonials__card').length).toBe(1);
  });

  it('should switch with the arrows and wrap around', async () => {
    const previous = element.querySelector<HTMLButtonElement>('.testimonials__arrow')!;
    const next = element.querySelectorAll<HTMLButtonElement>('.testimonials__arrow')[1];
    next.click();
    await fixture.whenStable();
    expect(element.querySelector('.testimonials__counter')?.textContent).toContain('2 / 4');
    previous.click();
    previous.click();
    await fixture.whenStable();
    expect(element.querySelector('.testimonials__counter')?.textContent).toContain('4 / 4');
  });

  it('should show author and role below the quote', () => {
    expect(element.querySelector('figcaption')?.textContent).toContain('Team partner');
  });

  it('should jump to a recommendation with the dots', async () => {
    element.querySelectorAll<HTMLButtonElement>('.testimonials__dot')[2].click();
    await fixture.whenStable();
    expect(element.querySelector('.testimonials__counter')?.textContent).toContain('3 / 4');
  });
});
