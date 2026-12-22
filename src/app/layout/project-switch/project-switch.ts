import { Component, computed, inject, signal } from '@angular/core';
import { PROJECTS } from '../../core/data/projects';
import { ProjectKey } from '../../core/i18n/translations.model';
import { ProjectVisibilityService } from '../../core/services/project-visibility.service';
import { TranslationService } from '../../core/services/translation.service';

/** State of saving the choice on the server. */
type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

/** Hidden menu (five quick clicks on the logo) that switches projects out of the portfolio. */
@Component({
  selector: 'app-project-switch',
  templateUrl: './project-switch.html',
  styleUrl: './project-switch.scss',
  host: { '(document:keydown.escape)': 'close()' },
})
export class ProjectSwitch {
  protected readonly texts = inject(TranslationService).texts;
  protected readonly visibility = inject(ProjectVisibilityService);
  protected readonly projects = PROJECTS;
  protected readonly status = signal<SaveStatus>('idle');
  protected readonly password = signal('');
  private readonly draft = signal<ProjectKey[] | null>(null);
  protected readonly hidden = computed(() => this.draft() ?? this.visibility.hiddenKeys());

  /**
   * Ticks or unticks a project in the menu. Nothing is stored until "save" is pressed.
   * @param key The project to switch.
   */
  protected toggle(key: ProjectKey): void {
    const hidden = this.hidden();
    this.draft.set(hidden.includes(key) ? hidden.filter((k) => k !== key) : [...hidden, key]);
    this.status.set('idle');
  }

  /**
   * Remembers the password while it is typed.
   * @param event The input event of the password field.
   */
  protected onPasswordInput(event: Event): void {
    this.password.set((event.target as HTMLInputElement).value);
  }

  /**
   * Sends the choice and the password to the server.
   * @param event The submit event of the form.
   */
  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    if (this.password() === '' || this.status() === 'saving') return;
    this.status.set('saving');
    const isSaved = await this.visibility.save(this.hidden(), this.password());
    this.status.set(isSaved ? 'saved' : 'error');
    if (isSaved) this.draft.set(null);
  }

  /** Closes the menu and forgets the password and unsaved changes. */
  protected close(): void {
    this.visibility.closeMenu();
    this.draft.set(null);
    this.password.set('');
    this.status.set('idle');
  }

  /**
   * Closes the menu when the dark area next to the dialog is clicked.
   * @param event The click on the overlay.
   */
  protected onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.close();
  }

  /**
   * Gives the text that tells how saving went.
   * @returns The translated feedback, empty while nothing was saved.
   */
  protected statusText(): string {
    const status = this.status();
    return status === 'idle' ? '' : this.texts().projectSwitch.status[status];
  }
}
