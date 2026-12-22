import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ProjectVisibilityService } from './project-visibility.service';

/** Builds a fetch answer with the given JSON body. */
function answer(body: unknown, ok = true): Promise<Response> {
  return Promise.resolve({ ok, json: () => Promise.resolve(body) } as Response);
}

describe('ProjectVisibilityService', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => vi.unstubAllGlobals());

  it('should load the hidden projects from the server', async () => {
    fetchMock.mockReturnValue(answer({ hidden: ['goldenBasar'] }));
    const service = TestBed.inject(ProjectVisibilityService);
    await service.load();
    expect(service.isLoaded()).toBe(true);
    expect(service.isHidden('goldenBasar')).toBe(true);
    expect(service.isHidden('join')).toBe(false);
  });

  it('should show every project when the server gives no answer', async () => {
    fetchMock.mockRejectedValue(new Error('offline'));
    const service = TestBed.inject(ProjectVisibilityService);
    await service.load();
    expect(service.isLoaded()).toBe(true);
    expect(service.hiddenKeys()).toEqual([]);
  });

  it('should open the menu only after five quick clicks', () => {
    fetchMock.mockReturnValue(answer({ hidden: [] }));
    const service = TestBed.inject(ProjectVisibilityService);
    for (let click = 0; click < 4; click++) service.registerLogoClick();
    expect(service.isMenuOpen()).toBe(false);
    service.registerLogoClick();
    expect(service.isMenuOpen()).toBe(true);
  });

  it('should save the list with the password and take over the answer', async () => {
    fetchMock.mockReturnValue(answer({ hidden: [] }));
    const service = TestBed.inject(ProjectVisibilityService);
    fetchMock.mockReturnValue(answer({ success: true, hidden: ['pokedex'] }));
    expect(await service.save(['pokedex'], 'secret')).toBe(true);
    expect(service.isHidden('pokedex')).toBe(true);
    const request = fetchMock.mock.lastCall?.[1] as RequestInit;
    expect(request.method).toBe('POST');
    expect(String(request.body)).toContain('pokedex');
  });

  it('should keep the list when the password is wrong', async () => {
    fetchMock.mockReturnValue(answer({ hidden: [] }));
    const service = TestBed.inject(ProjectVisibilityService);
    fetchMock.mockReturnValue(answer({ success: false }, false));
    expect(await service.save(['pokedex'], 'wrong')).toBe(false);
    expect(service.isHidden('pokedex')).toBe(false);
  });
});
