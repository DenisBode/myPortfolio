import { TestBed } from '@angular/core/testing';
import { Privacy } from './privacy';

describe('Privacy', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Privacy] }).compileComponents();
    const fixture = TestBed.createComponent(Privacy);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should show the heading and the controller', () => {
    expect(element.querySelector('h1')?.textContent).toContain('Datenschutz');
    expect(element.textContent).toContain('Denis Bode');
  });
});
