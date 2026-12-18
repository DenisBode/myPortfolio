import {
  validateEmail,
  validateMessage,
  validateName,
  validatePrivacy,
} from './contact-validation';

describe('contact validation', () => {
  it('should reject empty and too short names', () => {
    expect(validateName('  ')).toBe('nameRequired');
    expect(validateName('D')).toBe('nameShort');
    expect(validateName('Denis')).toBeNull();
  });

  it('should reject empty and malformed e-mail addresses', () => {
    expect(validateEmail('')).toBe('emailRequired');
    expect(validateEmail('denis@')).toBe('emailInvalid');
    expect(validateEmail('denis@example')).toBe('emailInvalid');
    expect(validateEmail('denis@example.de')).toBeNull();
  });

  it('should reject empty and too short messages', () => {
    expect(validateMessage('')).toBe('messageRequired');
    expect(validateMessage('Hallo')).toBe('messageShort');
    expect(validateMessage('Hallo, ich habe eine Frage.')).toBeNull();
  });

  it('should require the privacy checkbox', () => {
    expect(validatePrivacy(false)).toBe('privacyRequired');
    expect(validatePrivacy(true)).toBeNull();
  });
});
