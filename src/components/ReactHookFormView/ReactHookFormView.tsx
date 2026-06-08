import { useMemo } from 'react';
import { Controller, useForm, useWatch, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type z } from 'zod';
import { GENDER_OPTIONS } from '../../types/form';
import { createFormSchema, type FormValues } from '../../schemas/formSchema';
import { useCountries } from '../../store/countriesStore';
import { useFormSubmissionsStore } from '../../store/formSubmissionsStore';
import { fileToBase64 } from '../../utils/imageToBase64';
import CountryAutocomplete from '../CountryAutocomplete/CountryAutocomplete';
import FieldError from '../FieldError/FieldError';
import PasswordStrength from '../PasswordStrength/PasswordStrength';
import '../../styles/form.css';
import './ReactHookFormView.css';

export interface ReactHookFormViewProps {
  onSuccess: () => void;
}

type SchemaInput = z.input<ReturnType<typeof createFormSchema>>;

type FormInput = Omit<SchemaInput, 'acceptedTerms' | 'age' | 'image'> & {
  age?: string | number;
  acceptedTerms?: boolean;
  image?: File;
};

function ReactHookFormView({ onSuccess }: ReactHookFormViewProps) {
  const countries = useCountries();
  const addSubmission = useFormSubmissionsStore((state) => state.addSubmission);
  const schema = useMemo(() => createFormSchema(countries), [countries]);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isValid, isSubmitting },
  } = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(schema) as Resolver<FormInput, unknown, FormValues>,
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      country: '',
      acceptedTerms: false,
    },
  });

  const passwordValue = useWatch({ control, name: 'password' }) ?? '';

  const inputClass = (fieldName: keyof FormInput): string =>
    ['form-field__input', errors[fieldName] ? 'form-field__input--invalid' : '']
      .filter(Boolean)
      .join(' ');

  const onSubmit = handleSubmit(async (data) => {
    const imageBase64 = await fileToBase64(data.image);

    addSubmission({
      source: 'rhf',
      name: data.name,
      age: data.age,
      email: data.email,
      gender: data.gender,
      acceptedTerms: data.acceptedTerms,
      country: data.country,
      imageBase64,
    });

    reset();
    onSuccess();
  });

  return (
    <form className="rhf-form" noValidate onSubmit={onSubmit}>
      <div className="form-field">
        <label className="form-field__label" htmlFor="rhf-name">
          Name
        </label>
        <input
          id="rhf-name"
          type="text"
          className={inputClass('name')}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'rhf-name-error' : undefined}
          {...register('name')}
        />
        <FieldError id="rhf-name-error" message={errors.name?.message} />
      </div>

      <div className="form-field">
        <label className="form-field__label" htmlFor="rhf-age">
          Age
        </label>
        <input
          id="rhf-age"
          type="number"
          min="0"
          className={inputClass('age')}
          aria-invalid={Boolean(errors.age)}
          aria-describedby={errors.age ? 'rhf-age-error' : undefined}
          {...register('age')}
        />
        <FieldError id="rhf-age-error" message={errors.age?.message} />
      </div>

      <div className="form-field">
        <label className="form-field__label" htmlFor="rhf-email">
          Email
        </label>
        <input
          id="rhf-email"
          type="email"
          className={inputClass('email')}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'rhf-email-error' : undefined}
          {...register('email')}
        />
        <FieldError id="rhf-email-error" message={errors.email?.message} />
      </div>

      <fieldset className="form-field rhf-form__fieldset">
        <legend className="form-field__label">Gender</legend>
        <div className="form-field__group">
          {GENDER_OPTIONS.map((gender) => (
            <label key={gender} className="form-field__option">
              <input type="radio" value={gender} {...register('gender')} />
              {gender}
            </label>
          ))}
        </div>
        <FieldError id="rhf-gender-error" message={errors.gender?.message} />
      </fieldset>

      <div className="form-field">
        <label className="form-field__label" htmlFor="rhf-password">
          Password
        </label>
        <input
          id="rhf-password"
          type="password"
          className={inputClass('password')}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'rhf-password-error' : undefined}
          {...register('password')}
        />
        <FieldError
          id="rhf-password-error"
          message={errors.password?.message}
        />
        <PasswordStrength password={passwordValue} />
      </div>

      <div className="form-field">
        <label className="form-field__label" htmlFor="rhf-confirm-password">
          Confirm password
        </label>
        <input
          id="rhf-confirm-password"
          type="password"
          className={inputClass('confirmPassword')}
          aria-invalid={Boolean(errors.confirmPassword)}
          aria-describedby={
            errors.confirmPassword ? 'rhf-confirm-password-error' : undefined
          }
          {...register('confirmPassword')}
        />
        <FieldError
          id="rhf-confirm-password-error"
          message={errors.confirmPassword?.message}
        />
      </div>

      <CountryAutocomplete
        id="rhf-country"
        label="Country"
        error={errors.country?.message}
        inputProps={register('country')}
      />

      <div className="form-field">
        <label className="form-field__label" htmlFor="rhf-image">
          Profile picture
        </label>
        <Controller
          name="image"
          control={control}
          render={({ field: { onChange, onBlur, name, ref } }) => (
            <input
              id="rhf-image"
              type="file"
              accept="image/png,image/jpeg,.png,.jpg,.jpeg"
              className={inputClass('image')}
              aria-invalid={Boolean(errors.image)}
              aria-describedby={errors.image ? 'rhf-image-error' : undefined}
              name={name}
              onBlur={onBlur}
              ref={ref}
              onChange={(event) => {
                onChange(event.target.files?.[0]);
              }}
            />
          )}
        />
        <FieldError id="rhf-image-error" message={errors.image?.message} />
      </div>

      <div className="form-field">
        <div className="form-field__checkbox-row">
          <input
            id="rhf-terms"
            type="checkbox"
            aria-invalid={Boolean(errors.acceptedTerms)}
            aria-describedby={
              errors.acceptedTerms ? 'rhf-terms-error' : undefined
            }
            {...register('acceptedTerms')}
          />
          <label htmlFor="rhf-terms">I accept the Terms and Conditions</label>
        </div>
        <FieldError
          id="rhf-terms-error"
          message={errors.acceptedTerms?.message}
        />
      </div>

      <div className="form-field__actions">
        <button
          type="submit"
          className="form-field__button form-field__button--primary"
          disabled={!isValid || isSubmitting}
        >
          Submit
        </button>
      </div>
    </form>
  );
}

export default ReactHookFormView;
