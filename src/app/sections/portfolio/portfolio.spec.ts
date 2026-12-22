import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ProjectVisibilityService } from '../../core/services/project-visibility.service';
import { TranslationService } from '../../core/services/translation.service';
import { Portfolio } from './portfolio';

describe('Portfolio', () => {
  afterEach(() => vi.unstubAllGlobals());

  let fixture: ComponentFixture<Portfolio>;
  let element: HTMLElement;

  beforeEach(async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    await TestBed.configureTestingModule({ imports: [Portfolio] }).compileComponents();
    TestBed.inject(TranslationService).setLanguage('en');
    await TestBed.inject(ProjectVisibilityService).load();
    fixture = TestBed.createComponent(Portfolio);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should use the id the navigation links to', () => {
    expect(element.querySelector('#portfolio')).toBeTruthy();
  });

  it('should show the heading', () => {
    expect(element.querySelector('h2')?.textContent).toContain('Portfolio');
  });

  it('should show a card for every project', () => {
    expect(element.querySelectorAll('.portfolio__card').length).toBe(5);
  });

  it('should filter the cards by topic', async () => {
    const buttons = element.querySelectorAll<HTMLButtonElement>('.portfolio__filter');
    buttons[1].click();
    await fixture.whenStable();
    expect(element.querySelectorAll('.portfolio__card').length).toBe(1);
    buttons[0].click();
    await fixture.whenStable();
    expect(element.querySelectorAll('.portfolio__card').length).toBe(5);
  });

  it('should show the preview images with alt text', () => {
    const images = element.querySelectorAll<HTMLImageElement>('.portfolio__image');
    expect(images.length).toBe(5);
    expect(images[0].alt).toBe('Preview of Join');
    expect(images[1].alt).toBe('Preview of El Pollo Loco');
    expect(images[2].alt).toBe('Preview of Pokédex');
    expect(images[3].alt).toBe('Preview of PollApp');
    expect(images[4].alt).toBe('Preview of Golden Basar');
  });

  it('should show a note instead of a GitHub button for projects with private code', () => {
    const notes = element.querySelectorAll('.portfolio__private');
    expect(notes.length).toBe(1);
    expect(notes[0].textContent).toContain('not public');
  });

  it('should link every project to live demo and GitHub', () => {
    const links = element.querySelectorAll<HTMLAnchorElement>('.portfolio__link');
    expect(links.length).toBe(9);
    links.forEach((link) => expect(link.href.startsWith('https://')).toBe(true));
  });

  it('should leave out a project that was switched off in the hidden menu', async () => {
    TestBed.inject(ProjectVisibilityService).hiddenKeys.set(['goldenBasar']);
    await fixture.whenStable();
    expect(element.querySelectorAll('.portfolio__card').length).toBe(4);
    expect(element.textContent).not.toContain('Golden Basar');
  });
});
