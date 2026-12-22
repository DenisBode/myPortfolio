import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslationService } from '../../core/services/translation.service';
import { Privacy } from './privacy';

describe('Privacy', () => {
  let fixture: ComponentFixture<Privacy>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Privacy] }).compileComponents();
    TestBed.inject(TranslationService).setLanguage('de');
    fixture = TestBed.createComponent(Privacy);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should show the heading and the controller', () => {
    expect(element.querySelector('h1')?.textContent).toContain('Datenschutz');
    expect(element.textContent).toContain('Denis Bode');
  });

  it('should show the English version after switching the language', async () => {
    TestBed.inject(TranslationService).setLanguage('en');
    await fixture.whenStable();
    expect(element.querySelector('h1')?.textContent).toContain('Privacy policy');
    expect(element.textContent).toContain('Denis Bode');
  });
});
