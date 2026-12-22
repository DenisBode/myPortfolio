import { Injectable, signal } from '@angular/core';
import { ProjectKey } from '../i18n/translations.model';

const ENDPOINT = '/project-visibility.php';
const CLICKS_TO_OPEN = 5;
const CLICK_WINDOW_MS = 2000;

/**
 * Hidden menu of the owner: projects can be switched out of the portfolio for every visitor.
 * The choice is stored by a PHP script on the server, saving it needs the owner's password.
 */
@Injectable({ providedIn: 'root' })
export class ProjectVisibilityService {
  readonly isMenuOpen = signal(false);
  readonly isLoaded = signal(false);
  readonly hiddenKeys = signal<ProjectKey[]>([]);
  private clickTimes: number[] = [];

  /** Loads the hidden projects as soon as the service is used. */
  constructor() {
    void this.load();
  }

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
   * Reads the hidden projects from the server. Without an answer every project is shown.
   * @returns A promise that settles once the list is known.
   */
  async load(): Promise<void> {
    try {
      const response = await fetch(ENDPOINT);
      const result = (await response.json()) as { hidden?: unknown };
      this.hiddenKeys.set(this.toKeys(result.hidden));
    } catch {
      this.hiddenKeys.set([]);
    } finally {
      this.isLoaded.set(true);
    }
  }

  /**
   * Stores the hidden projects on the server for every visitor.
   * @param hidden The projects to switch out of the portfolio.
   * @param password The password of the owner.
   * @returns True when the server accepted the password and saved the list.
   */
  async save(hidden: ProjectKey[], password: string): Promise<boolean> {
    try {
      const response = await fetch(ENDPOINT, this.buildRequest(hidden, password));
      const result = (await response.json()) as { success?: boolean; hidden?: unknown };
      const isSaved = response.ok && result.success === true;
      if (isSaved) this.hiddenKeys.set(this.toKeys(result.hidden));
      return isSaved;
    } catch {
      return false;
    }
  }

  /**
   * Builds the POST request that carries the list and the password.
   * @param hidden The projects to hide.
   * @param password The password of the owner.
   * @returns The options for fetch.
   */
  private buildRequest(hidden: ProjectKey[], password: string): RequestInit {
    return {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hidden, password }),
    };
  }

  /**
   * Turns the answer of the server into a list of project keys.
   * @param value The value of the "hidden" field.
   * @returns The keys, empty when the value is not a list of texts.
   */
  private toKeys(value: unknown): ProjectKey[] {
    if (!Array.isArray(value)) return [];
    return value.filter((key): key is ProjectKey => typeof key === 'string');
  }
}
