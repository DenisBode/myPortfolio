import { TestBed } from '@angular/core/testing';
import { ProjectVisibilityService } from './project-visibility.service';

describe('ProjectVisibilityService', () => {
  let service: ProjectVisibilityService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(ProjectVisibilityService);
  });

  it('should open the menu only after five quick clicks', () => {
    for (let click = 0; click < 4; click++) service.registerLogoClick();
    expect(service.isMenuOpen()).toBe(false);
    service.registerLogoClick();
    expect(service.isMenuOpen()).toBe(true);
  });

  it('should hide a project, remember it and show it again', () => {
    service.toggle('pokedex');
    expect(service.isHidden('pokedex')).toBe(true);
    expect(localStorage.getItem('hiddenProjects')).toContain('pokedex');
    service.toggle('pokedex');
    expect(service.isHidden('pokedex')).toBe(false);
  });
});
