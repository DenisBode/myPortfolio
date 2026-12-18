import { TestBed } from '@angular/core/testing';
import { LegalNotice } from './legal-notice';

describe('LegalNotice', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [LegalNotice] }).compileComponents();
    const fixture = TestBed.createComponent(LegalNotice);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should show the heading and the name', () => {
    expect(element.querySelector('h1')?.textContent).toContain('Impressum');
    expect(element.textContent).toContain('Denis Bode');
  });
});
