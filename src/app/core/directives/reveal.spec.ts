import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Reveal } from './reveal';

@Component({ imports: [Reveal], template: '<div appReveal class="box"></div>' })
class Host {}

@Component({
  imports: [Reveal],
  template: '<div appReveal="left" [revealDelay]="120" class="box"></div>',
})
class DirectedHost {}

describe('Reveal', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('should show the element right away without IntersectionObserver', async () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const box = (fixture.nativeElement as HTMLElement).querySelector('.box');
    expect(box?.classList.contains('reveal')).toBe(true);
    expect(box?.classList.contains('reveal--visible')).toBe(true);
  });

  it('should show the element once it intersects', async () => {
    let callback: IntersectionObserverCallback = () => undefined;
    class FakeObserver {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb;
      }
      observe(): void {}
      disconnect(): void {}
    }
    vi.stubGlobal('IntersectionObserver', FakeObserver);
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const box = (fixture.nativeElement as HTMLElement).querySelector('.box');
    expect(box?.classList.contains('reveal--visible')).toBe(false);
    callback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
    await fixture.whenStable();
    expect(box?.classList.contains('reveal--visible')).toBe(true);
  });

  it('should slide in from below by default', async () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const box = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.box');
    expect(box?.getAttribute('data-reveal')).toBe('up');
  });

  it('should use the given direction and delay', async () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    const fixture = TestBed.createComponent(DirectedHost);
    await fixture.whenStable();
    const box = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.box');
    expect(box?.getAttribute('data-reveal')).toBe('left');
    expect(box?.style.getPropertyValue('--reveal-delay')).toBe('120ms');
  });
});
