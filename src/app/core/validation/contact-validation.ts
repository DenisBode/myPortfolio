import { ContactErrorKey } from '../i18n/translations.model';

const MIN_NAME_LENGTH = 2;
const MIN_MESSAGE_LENGTH = 10;
const MAX_EMAIL_LENGTH = 254;
const MAX_LOCAL_LENGTH = 64;
const MAX_DOMAIN_LENGTH = 253;
/** Only common characters in the local part, in parts separated by single dots (none at the edges). */
const LOCAL_PATTERN = /^[a-z0-9_%+-]+(\.[a-z0-9_%+-]+)*$/i;
/** A name part of the domain: up to 63 letters, digits and hyphens, no hyphen at the edges. */
const DOMAIN_LABEL_PATTERN = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/i;
/** The ending after the last dot: two to 24 letters. */
const TOP_LEVEL_PATTERN = /^[a-z]{2,24}$/i;
/** The local part may not start or end with one of these. */
const LOCAL_EDGE_PATTERN = /^[_%+-]|[_%+-]$/;
/** Hyphens at the third and fourth place are reserved for encoded names, so they never occur here. */
const RESERVED_HYPHEN_PATTERN = /^..--/;
/** Endings that never reach a real inbox (RFC 2606, RFC 6761) or that are in use for networks only. */
const RESERVED_ENDINGS = ['test', 'example', 'invalid', 'localhost', 'local', 'internal', 'lan'];
/** Endings that are typos of "com" and "de". No such ending exists. */
const TYPO_ENDINGS = ['con', 'cmo', 'comm', 'coom', 'ocm', 'vom', 'cim', 'dee', 'ded'];
/** Domains of big mail providers with a typo in the name. */
const TYPO_DOMAINS = [
  'gmial.com',
  'gmai.com',
  'gmil.com',
  'gmaill.com',
  'gamil.com',
  'gnail.com',
  'hotmal.com',
  'hotmial.com',
  'yahooo.com',
  'outlok.com',
];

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
  return isEmailAddress(email) ? null : 'emailInvalid';
}

/**
 * Checks the whole address: local part, exactly one @, and a domain with an ending.
 * @param email The trimmed address.
 * @returns True when every part is valid.
 */
function isEmailAddress(email: string): boolean {
  const parts = email.split('@');
  if (parts.length !== 2 || email.length > MAX_EMAIL_LENGTH) return false;
  const [local, domain] = parts;
  return isLocalPart(local) && isDomain(domain);
}

/**
 * Checks the part before the @.
 * @param local The text before the @.
 * @returns True when it is not too long and has no leading, trailing or double dots.
 */
function isLocalPart(local: string): boolean {
  const isShape = local.length <= MAX_LOCAL_LENGTH && LOCAL_PATTERN.test(local);
  return isShape && !LOCAL_EDGE_PATTERN.test(local);
}

/**
 * Checks the part after the @.
 * @param domain The text after the @, such as "example.de".
 * @returns True when it has at least one name part and a valid ending, each part non-empty.
 */
function isDomain(domain: string): boolean {
  if (domain.length > MAX_DOMAIN_LENGTH) return false;
  const labels = domain.split('.');
  const topLevel = labels.pop() ?? '';
  const isNameValid =
    labels.length > 0 && labels.every((label) => DOMAIN_LABEL_PATTERN.test(label));
  const isRepeated = labels.at(-1)?.toLowerCase() === topLevel.toLowerCase();
  const isShape = isNameValid && !isRepeated && TOP_LEVEL_PATTERN.test(topLevel);
  return isShape && !hasKnownMistake(domain.toLowerCase(), labels, topLevel.toLowerCase());
}

/**
 * Finds domains that cannot be right: reserved or mistyped endings, mistyped provider names
 * and names with hyphens at the third and fourth place.
 * @param domain The whole domain in lower case.
 * @param labels The name parts of the domain, without the ending.
 * @param topLevel The ending in lower case.
 * @returns True when the domain is a known mistake.
 */
function hasKnownMistake(domain: string, labels: string[], topLevel: string): boolean {
  const isReserved = RESERVED_ENDINGS.includes(topLevel) || TYPO_ENDINGS.includes(topLevel);
  const isReservedHyphen = labels.some((label) => RESERVED_HYPHEN_PATTERN.test(label));
  return isReserved || isReservedHyphen || TYPO_DOMAINS.includes(domain);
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
