import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProjectVisibilityService } from '../../core/services/project-visibility.service';
import { TranslationService } from '../../core/services/translation.service';
import { Header } from './header';

describe('Header', () => {
  let fixture: ComponentFixture<Header>;
  let element: HTMLElement;
  let translation: TranslationService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
    translation = TestBed.inject(TranslationService);
  });

  it('should show the navigation links, contact only for the mobile menu', () => {
    expect(element.querySelectorAll('.header__link').length).toBe(4);
    expect(element.querySelectorAll('.header__item--mobile').length).toBe(1);
  });

  it('should toggle the mobile menu', async () => {
    const toggle = element.querySelector('.header__toggle') as HTMLButtonElement;
    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
  });

  it('should switch the language', async () => {
    const buttons = element.querySelectorAll('.header__language');
    (buttons[0] as HTMLButtonElement).click();
    expect(translation.language()).toBe('de');
  });

  it('should open the hidden project menu after five quick clicks on the logo', () => {
    const logo = element.querySelector<HTMLAnchorElement>('.header__logo')!;
    for (let click = 0; click < 5; click++) logo.click();
    expect(TestBed.inject(ProjectVisibilityService).isMenuOpen()).toBe(true);
  });
});
