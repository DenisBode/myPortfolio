import { Component, computed, inject, signal } from '@angular/core';
import { PROJECTS } from '../../core/data/projects';
import { Reveal } from '../../core/directives/reveal';
import { ProjectFilter, ProjectKey } from '../../core/i18n/translations.model';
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
    PROJECTS.filter((project) => this.isVisible(project.key, project.category)),
  );

  /**
   * Shows only the projects of the given topic, or all of them.
   * @param filter The topic to show.
   */
  protected setFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
  }

  /**
   * Checks whether a project is to be shown: the list of hidden projects must be known,
   * the project must not be switched off and it must match the chosen topic.
   * @param key The project to look at.
   * @param category The topic of the project.
   * @returns True when the project is shown.
   */
  private isVisible(key: ProjectKey, category: string): boolean {
    const isSwitchedOn = this.visibility.isLoaded() && !this.visibility.isHidden(key);
    return isSwitchedOn && this.matchesFilter(category);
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
