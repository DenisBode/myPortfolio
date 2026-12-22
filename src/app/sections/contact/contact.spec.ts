import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { ContactService } from '../../core/services/contact.service';
import { TranslationService } from '../../core/services/translation.service';
import { Contact } from './contact';

describe('Contact', () => {
  let fixture: ComponentFixture<Contact>;
  let element: HTMLElement;
  const send = vi.fn();

  beforeEach(async () => {
    send.mockReset();
    await TestBed.configureTestingModule({
      imports: [Contact],
      providers: [provideRouter([]), { provide: ContactService, useValue: { send } }],
    }).compileComponents();
    TestBed.inject(TranslationService).setLanguage('en');
    fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  async function type(selector: string, value: string): Promise<void> {
    const field = element.querySelector<HTMLInputElement>(selector) as HTMLInputElement;
    field.value = value;
    field.dispatchEvent(new Event('input'));
    field.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
  }

  function submitButton(): HTMLButtonElement {
    return element.querySelector('.contact__submit') as HTMLButtonElement;
  }

  it('should use the id the hero button links to', () => {
    expect(element.querySelector('#contact')).toBeTruthy();
  });

  it('should open the privacy policy in the same tab', () => {
    const link = element.querySelector<HTMLAnchorElement>('.contact__privacy-link')!;
    expect(link.getAttribute('href')).toBe('/datenschutz');
    expect(link.hasAttribute('target')).toBe(false);
  });

  it('should keep the send button disabled and show no errors at first', () => {
    expect(submitButton().disabled).toBe(true);
    expect(element.querySelector('#contact-name-error')?.textContent?.trim()).toBe('');
  });

  it('should show the error of a field after it was left empty', async () => {
    await type('#contact-name', '');
    expect(element.querySelector('#contact-name-error')?.textContent).toContain('enter your name');
  });

  it('should show an error for an invalid e-mail address', async () => {
    await type('#contact-email', 'denis@');
    expect(element.querySelector('#contact-email-error')?.textContent).toContain('valid e-mail');
  });

  async function fillValidForm(): Promise<void> {
    await type('#contact-name', 'Denis');
    await type('#contact-email', 'denis@example.de');
    await type('#contact-message', 'Hello, I have a question.');
    const checkbox = element.querySelector<HTMLInputElement>(
      '#contact-privacy',
    ) as HTMLInputElement;
    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change'));
    await fixture.whenStable();
  }

  async function submit(): Promise<void> {
    element.querySelector('form')?.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
  }

  it('should enable the send button only when everything is valid', async () => {
    await type('#contact-name', 'Denis');
    await type('#contact-email', 'denis@example.de');
    await type('#contact-message', 'Hello, I have a question.');
    expect(submitButton().disabled).toBe(true);
    await fillValidForm();
    expect(submitButton().disabled).toBe(false);
  });

  it('should send the message and confirm it', async () => {
    send.mockResolvedValue(true);
    await fillValidForm();
    await submit();
    expect(send).toHaveBeenCalledWith({
      name: 'Denis',
      email: 'denis@example.de',
      message: 'Hello, I have a question.',
      website: '',
    });
    expect(element.querySelector('.contact__feedback')?.textContent).toContain('Thank you');
    expect(submitButton().disabled).toBe(true);
  });

  it('should show an error and keep the input when sending fails', async () => {
    send.mockResolvedValue(false);
    await fillValidForm();
    await submit();
    expect(element.querySelector('.contact__feedback')?.textContent).toContain('did not work');
    expect(submitButton().disabled).toBe(false);
  });
});
