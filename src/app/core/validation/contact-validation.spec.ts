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

  it('should accept the valid test addresses', () => {
    expect(validateEmail('test@d.de')).toBeNull();
    expect(validateEmail('max.mustermann+portfolio@mail.example.com')).toBeNull();
    expect(validateEmail('a-b@my-domain.co')).toBeNull();
  });

  it('should reject addresses without @, domain or ending', () => {
    expect(validateEmail('test@de')).toBe('emailInvalid');
    expect(validateEmail('test@.de')).toBe('emailInvalid');
    expect(validateEmail('testd.de')).toBe('emailInvalid');
    expect(validateEmail('test@d.')).toBe('emailInvalid');
    expect(validateEmail('test@d.d')).toBe('emailInvalid');
    expect(validateEmail('@d.de')).toBe('emailInvalid');
    expect(validateEmail('a@@d.de')).toBe('emailInvalid');
  });

  it('should reject misplaced dots, hyphens and spaces', () => {
    expect(validateEmail('a..b@d.de')).toBe('emailInvalid');
    expect(validateEmail('.a@d.de')).toBe('emailInvalid');
    expect(validateEmail('a.@d.de')).toBe('emailInvalid');
    expect(validateEmail('a@d..de')).toBe('emailInvalid');
    expect(validateEmail('a@-d.de')).toBe('emailInvalid');
    expect(validateEmail('a@d-.de')).toBe('emailInvalid');
    expect(validateEmail('a b@d.de')).toBe('emailInvalid');
    expect(validateEmail('a@d.de1')).toBe('emailInvalid');
  });

  it('should reject unusual characters and unsafe input', () => {
    expect(validateEmail('a,b@d.de')).toBe('emailInvalid');
    expect(validateEmail('a<b>@d.de')).toBe('emailInvalid');
    expect(validateEmail('a"b@d.de')).toBe('emailInvalid');
    expect(validateEmail("a'b@d.de")).toBe('emailInvalid');
    expect(validateEmail('a;b@d.de')).toBe('emailInvalid');
    expect(validateEmail('ä@d.de')).toBe('emailInvalid');
    expect(validateEmail('a@dä.de')).toBe('emailInvalid');
    expect(validateEmail('a@d_d.de')).toBe('emailInvalid');
    expect(validateEmail('a@d.de,b@d.de')).toBe('emailInvalid');
    expect(validateEmail('a@[127.0.0.1]')).toBe('emailInvalid');
    expect(validateEmail('a@127.0.0.1')).toBe('emailInvalid');
    expect(validateEmail('a@d.de\nb@d.de')).toBe('emailInvalid');
  });

  it('should reject local parts that start or end with a special character', () => {
    expect(validateEmail('+a@d.de')).toBe('emailInvalid');
    expect(validateEmail('a-@d.de')).toBe('emailInvalid');
    expect(validateEmail('_a@d.de')).toBe('emailInvalid');
    expect(validateEmail('a_b@d.de')).toBeNull();
    expect(validateEmail('a+b@d.de')).toBeNull();
  });

  it('should reject reserved and mistyped endings', () => {
    expect(validateEmail('a@firma.test')).toBe('emailInvalid');
    expect(validateEmail('a@firma.local')).toBe('emailInvalid');
    expect(validateEmail('a@firma.invalid')).toBe('emailInvalid');
    expect(validateEmail('a@gmail.con')).toBe('emailInvalid');
    expect(validateEmail('a@gmx.dee')).toBe('emailInvalid');
    expect(validateEmail('a@web.cmo')).toBe('emailInvalid');
  });

  it('should reject mistyped names of big providers', () => {
    expect(validateEmail('a@gmial.com')).toBe('emailInvalid');
    expect(validateEmail('a@GMAIL.COM')).toBeNull();
    expect(validateEmail('a@hotmial.com')).toBe('emailInvalid');
    expect(validateEmail('a@gmail.com')).toBeNull();
  });

  it('should reject names with hyphens at the third and fourth place', () => {
    expect(validateEmail('a@ab--c.de')).toBe('emailInvalid');
    expect(validateEmail('a@xn--abc.de')).toBe('emailInvalid');
    expect(validateEmail('a@a-b-c.de')).toBeNull();
  });

  it('should reject a repeated ending', () => {
    expect(validateEmail('Denis.bode@gmx.de.de')).toBe('emailInvalid');
    expect(validateEmail('a@example.com.com')).toBe('emailInvalid');
    expect(validateEmail('a@example.COM.com')).toBe('emailInvalid');
    expect(validateEmail('Denis.bode@gmx.de')).toBeNull();
    expect(validateEmail('a@mail.example.com')).toBeNull();
  });

  it('should reject name parts and endings that are too long', () => {
    expect(validateEmail(`a@${'b'.repeat(64)}.de`)).toBe('emailInvalid');
    expect(validateEmail(`a@d.${'e'.repeat(25)}`)).toBe('emailInvalid');
    expect(validateEmail(`a@${'b'.repeat(63)}.de`)).toBeNull();
  });

  it('should accept upper case and numbers', () => {
    expect(validateEmail('Test.User99@Example.DE')).toBeNull();
    expect(validateEmail('  test@d.de  ')).toBeNull();
  });

  it('should reject addresses that are too long', () => {
    expect(validateEmail(`${'a'.repeat(65)}@d.de`)).toBe('emailInvalid');
    expect(validateEmail(`a@${'b'.repeat(250)}.de`)).toBe('emailInvalid');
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
