import { Injectable, signal } from '@angular/core';
import { ProjectKey } from '../i18n/translations.model';

const STORAGE_KEY = 'hiddenProjects';
const CLICKS_TO_OPEN = 5;
const CLICK_WINDOW_MS = 2000;

/**
 * Hidden menu of the owner: projects can be switched out of the portfolio.
 * The choice is kept in this browser only, other visitors still see every project.
 */
@Injectable({ providedIn: 'root' })
export class ProjectVisibilityService {
  readonly isMenuOpen = signal(false);
  readonly hiddenKeys = signal<ProjectKey[]>(this.readStored());
  private clickTimes: number[] = [];

  /** Counts a click on the logo and opens the menu after five quick clicks. */
  registerLogoClick(): void {
    const now = Date.now();
    this.clickTimes = [...this.clickTimes, now].filter((time) => now - time <= CLICK_WINDOW_MS);
    if (this.clickTimes.length < CLICKS_TO_OPEN) return;
    this.clickTimes = [];
    this.isMenuOpen.set(true);
  }

  /** Closes the hidden menu. */
  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  /**
   * Tells whether a project is switched out of the portfolio.
   * @param key The project to look at.
   * @returns True when the project is hidden.
   */
  isHidden(key: ProjectKey): boolean {
    return this.hiddenKeys().includes(key);
  }

  /**
   * Shows a hidden project again or hides a visible one, and remembers the choice.
   * @param key The project to switch.
   */
  toggle(key: ProjectKey): void {
    const isHidden = this.isHidden(key);
    this.hiddenKeys.update((keys) => (isHidden ? keys.filter((k) => k !== key) : [...keys, key]));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.hiddenKeys()));
  }

  /**
   * Reads the remembered choice of this browser.
   * @returns The keys of the hidden projects, empty when nothing valid is stored.
   */
  private readStored(): ProjectKey[] {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      return Array.isArray(stored) ? (stored as ProjectKey[]) : [];
    } catch {
      return [];
    }
  }
}
