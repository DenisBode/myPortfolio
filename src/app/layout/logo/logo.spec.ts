import { TestBed } from '@angular/core/testing';
import { Logo } from './logo';

describe('Logo', () => {
  it('should show the name with an accent letter', async () => {
    await TestBed.configureTestingModule({ imports: [Logo] }).compileComponents();
    const fixture = TestBed.createComponent(Logo);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent?.trim()).toBe('Denis');
    expect(element.querySelector('.logo__accent')?.textContent).toBe('s');
  });
});
