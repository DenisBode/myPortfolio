import { ContactErrorKey } from '../i18n/translations.model';

const MIN_NAME_LENGTH = 2;
const MIN_MESSAGE_LENGTH = 10;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Checks the name of the sender.
 * @param value The text typed into the name field.
 * @returns The key of the error, or null when the name is valid.
 */
export function validateName(value: string): ContactErrorKey | null {
  const name = value.trim();
  if (name.length === 0) return 'nameRequired';
  return name.length < MIN_NAME_LENGTH ? 'nameShort' : null;
}

/**
 * Checks the e-mail address of the sender.
 * @param value The text typed into the e-mail field.
 * @returns The key of the error, or null when the address is valid.
 */
export function validateEmail(value: string): ContactErrorKey | null {
  const email = value.trim();
  if (email.length === 0) return 'emailRequired';
  return EMAIL_PATTERN.test(email) ? null : 'emailInvalid';
}

/**
 * Checks the message of the sender.
 * @param value The text typed into the message field.
 * @returns The key of the error, or null when the message is valid.
 */
export function validateMessage(value: string): ContactErrorKey | null {
  const message = value.trim();
  if (message.length === 0) return 'messageRequired';
  return message.length < MIN_MESSAGE_LENGTH ? 'messageShort' : null;
}

/**
 * Checks that the privacy policy was accepted.
 * @param isAccepted Whether the checkbox is ticked.
 * @returns The key of the error, or null when it is ticked.
 */
export function validatePrivacy(isAccepted: boolean): ContactErrorKey | null {
  return isAccepted ? null : 'privacyRequired';
}
