import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ProjectVisibilityService } from '../../core/services/project-visibility.service';
import { ProjectSwitch } from './project-switch';

describe('ProjectSwitch', () => {
  let fixture: ComponentFixture<ProjectSwitch>;
  let element: HTMLElement;
  let visibility: ProjectVisibilityService;

  beforeEach(async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    await TestBed.configureTestingModule({ imports: [ProjectSwitch] }).compileComponents();
    visibility = TestBed.inject(ProjectVisibilityService);
    await visibility.load();
    fixture = TestBed.createComponent(ProjectSwitch);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => vi.unstubAllGlobals());

  it('should stay invisible until the menu is opened', async () => {
    expect(element.querySelector('[role="dialog"]')).toBeNull();
    visibility.isMenuOpen.set(true);
    await fixture.whenStable();
    expect(element.querySelectorAll('.project-switch__checkbox').length).toBe(5);
  });

  it('should not save without a password', async () => {
    visibility.isMenuOpen.set(true);
    await fixture.whenStable();
    expect(element.querySelector<HTMLButtonElement>('.project-switch__save')?.disabled).toBe(true);
  });

  it('should send the unticked project with the password', async () => {
    const save = vi.spyOn(visibility, 'save').mockResolvedValue(true);
    visibility.isMenuOpen.set(true);
    await fixture.whenStable();
    element.querySelectorAll<HTMLInputElement>('.project-switch__checkbox')[4].click();
    const password = element.querySelector<HTMLInputElement>('.project-switch__password')!;
    password.value = 'secret';
    password.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    element.querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(save).toHaveBeenCalledWith(['goldenBasar'], 'secret');
    expect(element.querySelector('.project-switch__status')?.textContent).toMatch(
      /Saved|Gespeichert/,
    );
  });

  it('should close and forget the password', async () => {
    visibility.isMenuOpen.set(true);
    await fixture.whenStable();
    element.querySelector<HTMLButtonElement>('.project-switch__close')?.click();
    await fixture.whenStable();
    expect(element.querySelector('[role="dialog"]')).toBeNull();
  });
});
