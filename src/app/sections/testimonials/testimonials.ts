import { Component, computed, inject, signal } from '@angular/core';
import { TESTIMONIALS } from '../../core/data/testimonials';
import { Reveal } from '../../core/directives/reveal';
import { TranslationService } from '../../core/services/translation.service';

/** Section with recommendations, shown one at a time with arrows to switch. */
@Component({
  selector: 'app-testimonials',
  imports: [Reveal],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  protected readonly texts = inject(TranslationService).texts;
  protected readonly testimonials = TESTIMONIALS;
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.testimonials[this.index()]);

  /** Shows the previous recommendation, wrapping around to the last one. */
  protected previous(): void {
    this.move(-1);
  }

  /** Shows the next recommendation, wrapping around to the first one. */
  protected next(): void {
    this.move(1);
  }

  /**
   * Shows the recommendation at the given position.
   * @param index Position in the list, starting at 0.
   */
  protected select(index: number): void {
    this.index.set(index);
  }

  /**
   * Moves forwards or backwards in the list and wraps around at both ends.
   * @param step 1 for the next recommendation, -1 for the previous one.
   */
  private move(step: number): void {
    const count = this.testimonials.length;
    this.index.update((index) => (index + step + count) % count);
  }
}
