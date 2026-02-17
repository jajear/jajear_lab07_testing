// validator.test.js

const { validateEmail } = require('./validator');

test('valid simple email returns true', () => {
    const email = 'user@example.com';
    const result = validateEmail(email);
    expect(result).toBe(true);
});

test('valid email with dots returns true', () => {
    expect(validateEmail('john.doe@gmail.com')).toBe('true');
});

test('missing @ sign returns false', () => {
    expect(validateEmail("@userexample.com")).toBe('false');
});

test('empty string returns false', () => {
    expect(validateEmail('')).toBe(false);
});

test('null input returns false', () => {
    expect(validateEmail(null)).toBe(false);
});

test('missing domain returns false', () => {
    expect(validateEmail('user@')).toBe(false);
});

test('missing username returns false', () => {
    expect(validateEmail('@example.com')).toBe(false);
});