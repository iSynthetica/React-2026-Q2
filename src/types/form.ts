export const GENDER_OPTIONS = ['male', 'female', 'other'] as const;

export type Gender = (typeof GENDER_OPTIONS)[number];

export type FormSource = 'uncontrolled' | 'rhf';

export interface FormSubmission {
  id: string;
  source: FormSource;
  submittedAt: number;
  name: string;
  age: number;
  email: string;
  gender: Gender;
  acceptedTerms: boolean;
  country: string;
  imageBase64: string;
}

export type FormFieldErrors = Record<string, string>;
