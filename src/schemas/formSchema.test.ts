import { describe, it, expect } from 'vitest';
import { MAX_IMAGE_SIZE_BYTES } from '../constants/form';
import { createFormSchema, validateFormValues } from './formSchema';

const countries = ['United States', 'Canada', 'Germany'];

function createImageFile(size = 1024): File {
  return new File([new Uint8Array(size)], 'photo.png', {
    type: 'image/png',
  });
}

function createValidValues(
  overrides: Partial<Record<string, unknown>> = {}
): Record<string, unknown> {
  return {
    name: 'John',
    age: '30',
    email: 'john@example.com',
    gender: 'male',
    acceptedTerms: true,
    password: 'Aa1!pass',
    confirmPassword: 'Aa1!pass',
    country: 'Canada',
    image: createImageFile(),
    ...overrides,
  };
}

describe('createFormSchema', () => {
  it('accepts valid form values', () => {
    const result = createFormSchema(countries).safeParse(createValidValues());

    expect(result.success).toBe(true);
  });

  it('rejects invalid name, age, and email', () => {
    const result = createFormSchema(countries).safeParse(
      createValidValues({
        name: 'john',
        age: '-1',
        email: 'invalid-email',
      })
    );

    expect(result.success).toBe(false);
  });

  it('rejects unknown country values', () => {
    const result = createFormSchema(countries).safeParse(
      createValidValues({ country: 'Atlantis' })
    );

    expect(result.success).toBe(false);
  });

  it('rejects mismatched passwords', () => {
    const result = createFormSchema(countries).safeParse(
      createValidValues({ confirmPassword: 'Different1!' })
    );

    expect(result.success).toBe(false);
  });

  it('rejects oversized images', () => {
    const result = createFormSchema(countries).safeParse(
      createValidValues({
        image: createImageFile(MAX_IMAGE_SIZE_BYTES + 1),
      })
    );

    expect(result.success).toBe(false);
  });
});

describe('validateFormValues', () => {
  it('returns parsed data for valid input', () => {
    const result = validateFormValues(createValidValues(), countries);

    expect(result.success).toBe(true);

    if (result.success === true) {
      expect(result.data.name).toBe('John');
      expect(result.data.age).toBe(30);
      expect(result.data.country).toBe('Canada');
    }
  });

  it('returns field errors for invalid input', () => {
    const result = validateFormValues(
      createValidValues({ name: 'john', acceptedTerms: false }),
      countries
    );

    expect(result.success).toBe(false);

    if (result.success === false) {
      expect(result.errors.name).toBe(
        'Name must start with an uppercase letter'
      );
      expect(result.errors.acceptedTerms).toBeTruthy();
    }
  });
});
