import { ViewportScroller } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { ContactFocusService } from './contact-focus.service';

describe('ContactFocusService', () => {
  let router: Router;
  let input: HTMLInputElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    router = TestBed.inject(Router);
    input = document.createElement('input');
    input.id = 'contact-name';
    document.body.append(input);
  });

  afterEach(() => {
    input.remove();
    vi.restoreAllMocks();
  });

  it('should navigate to the contact section and focus the name field', async () => {
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    await TestBed.inject(ContactFocusService).goToForm();
    expect(navigate).toHaveBeenCalledWith(['/'], { fragment: 'contact' });
    expect(document.activeElement).toBe(input);
  });

  it('should ask the form to empty itself every time', async () => {
    vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const service = TestBed.inject(ContactFocusService);
    expect(service.clearRequests()).toBe(0);
    await service.goToForm();
    await service.goToForm();
    expect(service.clearRequests()).toBe(2);
  });

  it('should scroll itself when the address is already the contact section', async () => {
    vi.spyOn(router, 'url', 'get').mockReturnValue('/#contact');
    const navigate = vi.spyOn(router, 'navigate');
    const scroll = vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor');
    await TestBed.inject(ContactFocusService).goToForm();
    expect(navigate).not.toHaveBeenCalled();
    expect(scroll).toHaveBeenCalledWith('contact');
    expect(document.activeElement).toBe(input);
  });
});
