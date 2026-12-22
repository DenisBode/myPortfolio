import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { ContactFocusService } from '../../core/services/contact-focus.service';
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

  it('should lead the e-mail icon and the e-mail address to the contact form', () => {
    const goToForm = vi.spyOn(TestBed.inject(ContactFocusService), 'goToForm').mockResolvedValue();
    const mailLinks = [
      element.querySelectorAll<HTMLAnchorElement>('.hero__social')[1],
      element.querySelector<HTMLAnchorElement>('.hero__email')!,
    ];
    mailLinks.forEach((link) => {
      const click = new MouseEvent('click', { bubbles: true, cancelable: true });
      link.dispatchEvent(click);
      expect(link.getAttribute('href')).toBe('/#contact');
      expect(click.defaultPrevented).toBe(true);
    });
    expect(goToForm).toHaveBeenCalledTimes(2);
  });

  it('should lead the "Let\'s talk" button to the contact form', () => {
    const goToForm = vi.spyOn(TestBed.inject(ContactFocusService), 'goToForm').mockResolvedValue();
    const button = element.querySelector<HTMLAnchorElement>('.hero__button')!;
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    button.dispatchEvent(click);
    expect(button.getAttribute('href')).toBe('/#contact');
    expect(click.defaultPrevented).toBe(true);
    expect(goToForm).toHaveBeenCalledOnce();
  });

  it('should leave the profile links alone', () => {
    const goToForm = vi.spyOn(TestBed.inject(ContactFocusService), 'goToForm').mockResolvedValue();
    const github = element.querySelectorAll<HTMLAnchorElement>('.hero__social')[0];
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    github.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(false);
    expect(goToForm).not.toHaveBeenCalled();
  });
});
