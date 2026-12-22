import { Component, computed, inject, signal } from '@angular/core';
import { PROJECTS } from '../../core/data/projects';
import { Reveal } from '../../core/directives/reveal';
import { ProjectFilter } from '../../core/i18n/translations.model';
import { ProjectVisibilityService } from '../../core/services/project-visibility.service';
import { TranslationService } from '../../core/services/translation.service';

/** Section that presents the projects as cards with live and GitHub links. */
@Component({
  selector: 'app-portfolio',
  imports: [Reveal],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
})
export class Portfolio {
  protected readonly texts = inject(TranslationService).texts;
  protected readonly filters: ProjectFilter[] = ['all', 'games', 'webApps'];
  protected readonly activeFilter = signal<ProjectFilter>('all');
  private readonly visibility = inject(ProjectVisibilityService);
  protected readonly visibleProjects = computed(() =>
    PROJECTS.filter(
      (project) => this.matchesFilter(project.category) && !this.visibility.isHidden(project.key),
    ),
  );

  /**
   * Shows only the projects of the given topic, or all of them.
   * @param filter The topic to show.
   */
  protected setFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
  }

  /**
   * Checks whether a project belongs to the chosen topic.
   * @param category The topic of the project.
   * @returns True when the project is to be shown.
   */
  private matchesFilter(category: string): boolean {
    const filter = this.activeFilter();
    return filter === 'all' || filter === category;
  }
}
