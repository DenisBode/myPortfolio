import {
  afterNextRender,
  computed,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';

/** Direction the element slides in from; "fade" only fades. */
export type RevealDirection = 'up' | 'left' | 'right' | 'fade';

/**
 * Fades an element in the first time it scrolls into view, sliding in from the given direction
 * (default: from below). `revealDelay` (in ms) staggers several elements one after another.
 * Without IntersectionObserver the element is simply shown.
 */
@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[class.reveal--visible]': 'isVisible()',
    '[attr.data-reveal]': 'direction()',
    '[style.--reveal-delay]': 'delayValue()',
  },
})
export class Reveal {
  readonly appReveal = input<RevealDirection | ''>('');
  readonly revealDelay = input(0);
  protected readonly direction = computed(() => this.appReveal() || 'up');
  protected readonly delayValue = computed(() => `${this.revealDelay()}ms`);
  protected readonly isVisible = signal(false);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.observe());
  }

  private observe(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.isVisible.set(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.isVisible.set(true);
        observer.disconnect();
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(this.element.nativeElement);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
