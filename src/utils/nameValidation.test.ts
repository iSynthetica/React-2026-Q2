import { describe, it, expect } from 'vitest';
import { hasUppercaseFirstLetter } from './nameValidation';

describe('hasUppercaseFirstLetter', () => {
  it('accepts names starting with an uppercase letter', () => {
    expect(hasUppercaseFirstLetter('John')).toBe(true);
    expect(hasUppercaseFirstLetter('  Alice')).toBe(true);
  });

  it('rejects names starting with a lowercase letter', () => {
    expect(hasUppercaseFirstLetter('john')).toBe(false);
  });

  it('rejects empty names', () => {
    expect(hasUppercaseFirstLetter('')).toBe(false);
    expect(hasUppercaseFirstLetter('   ')).toBe(false);
  });

  it('rejects names starting with a digit', () => {
    expect(hasUppercaseFirstLetter('1John')).toBe(false);
  });
});
