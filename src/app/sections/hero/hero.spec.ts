import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Hero } from './hero';

describe('Hero', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hero],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture: ComponentFixture<Hero> = TestBed.createComponent(Hero);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should show the name as main heading', () => {
    expect(element.querySelector('h1')?.textContent).toContain('Denis Bode');
  });

  it('should show three social links', () => {
    expect(element.querySelectorAll('.hero__social').length).toBe(3);
  });

  it('should describe the portrait for screen readers', () => {
    expect(element.querySelector('.hero__image')?.getAttribute('alt')).toBeTruthy();
  });
});
