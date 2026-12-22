import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectVisibilityService } from '../../core/services/project-visibility.service';
import { ProjectSwitch } from './project-switch';

describe('ProjectSwitch', () => {
  let fixture: ComponentFixture<ProjectSwitch>;
  let element: HTMLElement;
  let visibility: ProjectVisibilityService;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [ProjectSwitch] }).compileComponents();
    visibility = TestBed.inject(ProjectVisibilityService);
    fixture = TestBed.createComponent(ProjectSwitch);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should stay invisible until the menu is opened', async () => {
    expect(element.querySelector('[role="dialog"]')).toBeNull();
    visibility.isMenuOpen.set(true);
    await fixture.whenStable();
    expect(element.querySelectorAll('.project-switch__checkbox').length).toBe(5);
  });

  it('should hide a project when its box is unticked and close again', async () => {
    visibility.isMenuOpen.set(true);
    await fixture.whenStable();
    element.querySelector<HTMLInputElement>('.project-switch__checkbox')?.click();
    expect(visibility.hiddenKeys().length).toBe(1);
    element.querySelector<HTMLButtonElement>('.project-switch__close')?.click();
    await fixture.whenStable();
    expect(element.querySelector('[role="dialog"]')).toBeNull();
  });
});
