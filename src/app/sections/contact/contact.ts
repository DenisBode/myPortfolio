import {
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactErrorKey, ContactField } from '../../core/i18n/translations.model';
import { PROFILE } from '../../core/data/profile';
import { Reveal } from '../../core/directives/reveal';
import { ContactFocusService } from '../../core/services/contact-focus.service';
import { ContactService } from '../../core/services/contact.service';
import { TranslationService } from '../../core/services/translation.service';
import {
  validateEmail,
  validateMessage,
  validateName,
  validatePrivacy,
} from '../../core/validation/contact-validation';

/** Values the visitor entered into the contact form. */
interface ContactValues {
  name: string;
  email: string;
  message: string;
  privacy: boolean;
}

type ContactErrors = Record<ContactField, ContactErrorKey | null>;

/** Where the form stands: waiting, sending, or done with a result. */
type SendStatus = 'idle' | 'sending' | 'success' | 'error';

const EMPTY_VALUES: ContactValues = { name: '', email: '', message: '', privacy: false };
const UNTOUCHED: Record<ContactField, boolean> = {
  name: false,
  email: false,
  message: false,
  privacy: false,
};
const ALL_TOUCHED: Record<ContactField, boolean> = {
  name: true,
  email: true,
  message: true,
  privacy: true,
};
/** The fields in the order they appear in the form, with the id of their input. */
const FIELD_IDS: [ContactField, string][] = [
  ['name', 'contact-name'],
  ['email', 'contact-email'],
  ['message', 'contact-message'],
  ['privacy', 'contact-privacy'],
];

/** Section with the contact form. Errors show up once a field was left. */
@Component({
  selector: 'app-contact',
  imports: [RouterLink, Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly texts = inject(TranslationService).texts;
  protected readonly email = PROFILE.email;
  protected readonly status = signal<SendStatus>('idle');
  protected readonly values = signal<ContactValues>(EMPTY_VALUES);
  protected readonly touched = signal<Record<ContactField, boolean>>(UNTOUCHED);
  private readonly contactService = inject(ContactService);
  private readonly contactFocus = inject(ContactFocusService);
  private readonly form = viewChild<ElementRef<HTMLFormElement>>('contactForm');
  protected readonly isValid = computed(() =>
    Object.values(this.currentErrors()).every((error) => error === null),
  );
  private readonly currentErrors = computed<ContactErrors>(() => {
    const { name, email, message, privacy } = this.values();
    return {
      name: validateName(name),
      email: validateEmail(email),
      message: validateMessage(message),
      privacy: validatePrivacy(privacy),
    };
  });

  /** Empties the form whenever a contact link asks for it. */
  constructor() {
    effect(() => {
      if (this.contactFocus.clearRequests() > 0) untracked(() => this.clearForm());
    });
  }

  /**
   * Stores what the visitor typed into a text field.
   * @param field The field that changed.
   * @param event The input event of the field.
   */
  protected onInput(field: 'name' | 'email' | 'message', event: Event): void {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    this.values.update((values) => ({ ...values, [field]: target.value }));
    this.hideSuccess();
  }

  /**
   * Stores the state of the privacy checkbox and shows its error right away.
   * @param event The change event of the checkbox.
   */
  protected onPrivacyChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.values.update((values) => ({ ...values, privacy: target.checked }));
    this.touch('privacy');
    this.hideSuccess();
  }

  /**
   * Marks a field as visited, so that its error may be shown.
   * @param field The field that lost the focus.
   */
  protected touch(field: ContactField): void {
    this.touched.update((touched) => ({ ...touched, [field]: true }));
  }

  /**
   * Gives the error text of a field, or an empty text while it is fine or not visited yet.
   * @param field The field to look at.
   * @returns The translated error text.
   */
  protected errorText(field: ContactField): string {
    const error = this.currentErrors()[field];
    return this.touched()[field] && error ? this.texts().contact.errors[error] : '';
  }

  /**
   * Tells whether a field was visited and is correct, so that it stays green after the focus left.
   * @param field The field to look at.
   * @returns True when the field was left and has no error.
   */
  protected isFieldValid(field: ContactField): boolean {
    return this.touched()[field] && this.currentErrors()[field] === null;
  }

  /**
   * Gives the text that tells the visitor how sending went.
   * @returns The translated feedback, empty while nothing was sent.
   */
  protected feedbackText(): string {
    const status = this.status();
    return status === 'idle' ? '' : this.texts().contact.status[status];
  }

  /**
   * Sends the message when the form is valid and clears the form after success.
   * An incomplete form shows all its errors instead and jumps to the first wrong field.
   * @param event The submit event of the form.
   */
  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    if (this.status() === 'sending') return;
    if (!this.isValid()) return this.showAllErrors();
    const form = event.target as HTMLFormElement;
    const website = String(new FormData(form).get('website') ?? '');
    this.status.set('sending');
    const { name, email, message } = this.values();
    const isSent = await this.contactService.send({ name, email, message, website });
    this.status.set(isSent ? 'success' : 'error');
    if (isSent) this.resetForm(form);
  }

  /** Shows the errors of every field and puts the cursor into the first wrong one. */
  private showAllErrors(): void {
    this.touched.set(ALL_TOUCHED);
    const errors = this.currentErrors();
    const [, id] = FIELD_IDS.find(([field]) => errors[field]) ?? [];
    if (id) document.getElementById(id)?.focus();
  }

  /** Empties the form and removes errors and messages, unless a message is just being sent. */
  private clearForm(): void {
    const form = this.form()?.nativeElement;
    if (!form || this.status() === 'sending') return;
    this.resetForm(form);
    this.status.set('idle');
  }

  /** Removes the thank-you message as soon as the visitor starts a new message. */
  private hideSuccess(): void {
    if (this.status() === 'success') this.status.set('idle');
  }

  /**
   * Empties the form and hides all errors again.
   * @param form The form that was sent.
   */
  private resetForm(form: HTMLFormElement): void {
    form.reset();
    this.values.set(EMPTY_VALUES);
    this.touched.set(UNTOUCHED);
  }
}
