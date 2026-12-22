import { Component, inject } from '@angular/core';
import { PROJECTS } from '../../core/data/projects';
import { ProjectVisibilityService } from '../../core/services/project-visibility.service';
import { TranslationService } from '../../core/services/translation.service';

/** Hidden menu (five quick clicks on the logo) that switches projects out of the portfolio. */
@Component({
  selector: 'app-project-switch',
  templateUrl: './project-switch.html',
  styleUrl: './project-switch.scss',
  host: { '(document:keydown.escape)': 'visibility.closeMenu()' },
})
export class ProjectSwitch {
  protected readonly texts = inject(TranslationService).texts;
  protected readonly visibility = inject(ProjectVisibilityService);
  protected readonly projects = PROJECTS;

  /**
   * Closes the menu when the dark area next to the dialog is clicked.
   * @param event The click on the overlay.
   */
  protected onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.visibility.closeMenu();
  }
}
