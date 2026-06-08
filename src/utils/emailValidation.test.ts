import { describe, it, expect } from 'vitest';
import { isValidEmail } from './emailValidation';

describe('isValidEmail', () => {
  it('accepts a valid email', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
  });

  it('rejects email without @', () => {
    expect(isValidEmail('userexample.com')).toBe(false);
  });

  it('rejects email with multiple @ symbols', () => {
    expect(isValidEmail('user@@example.com')).toBe(false);
    expect(isValidEmail('user@ex@ample.com')).toBe(false);
  });

  it('rejects email with empty local part', () => {
    expect(isValidEmail('@example.com')).toBe(false);
  });

  it('rejects domain without a dot', () => {
    expect(isValidEmail('user@example')).toBe(false);
  });

  it('rejects domain ending with a dot', () => {
    expect(isValidEmail('user@example.')).toBe(false);
  });

  it('rejects domain starting with a dot', () => {
    expect(isValidEmail('user@.com')).toBe(false);
  });
});
