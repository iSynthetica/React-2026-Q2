import { z } from 'zod';
import { GENDER_OPTIONS } from '../types/form';
import { isValidEmail } from '../utils/emailValidation';
import { validateImageFile } from '../utils/imageValidation';
import { hasUppercaseFirstLetter } from '../utils/nameValidation';

export function createFormSchema(countries: readonly string[]) {
  const countrySet = new Set(countries);

  return z
    .object({
      name: z
        .string()
        .trim()
        .min(1, 'Name is required')
        .refine(
          hasUppercaseFirstLetter,
          'Name must start with an uppercase letter'
        ),
      age: z.coerce
        .number({ message: 'Age must be a number' })
        .finite('Age must be a number')
        .min(0, 'Age cannot be negative'),
      email: z
        .string()
        .trim()
        .min(1, 'Email is required')
        .refine(isValidEmail, 'Enter a valid email address'),
      gender: z.enum(GENDER_OPTIONS, {
        message: 'Gender is required',
      }),
      acceptedTerms: z.literal(true, {
        message: 'You must accept the Terms and Conditions',
      }),
      password: z.string().min(1, 'Password is required'),
      confirmPassword: z.string().min(1, 'Please confirm your password'),
      country: z
        .string()
        .trim()
        .min(1, 'Country is required')
        .refine(
          (value) => countrySet.has(value),
          'Country must be selected from the list'
        ),
      image: z
        .instanceof(File, { message: 'Image is required' })
        .superRefine((file, ctx) => {
          const result = validateImageFile(file);

          if (!result.valid) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: result.error ?? 'Invalid image',
            });
          }
        }),
    })
    .superRefine((data, ctx) => {
      if (data.password !== data.confirmPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Passwords must match',
          path: ['confirmPassword'],
        });
      }
    });
}

export type FormValues = z.infer<ReturnType<typeof createFormSchema>>;

export function formatZodErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const issue of error.issues) {
    const fieldName = issue.path[0];

    if (typeof fieldName === 'string' && !(fieldName in errors)) {
      errors[fieldName] = issue.message;
    }
  }

  return errors;
}

export function validateFormValues(
  values: unknown,
  countries: readonly string[]
):
  | { success: true; data: FormValues }
  | { success: false; errors: Record<string, string> } {
  const result = createFormSchema(countries).safeParse(values);

  if (result.success) {
    return { success: true as const, data: result.data };
  }

  return { success: false as const, errors: formatZodErrors(result.error) };
}
