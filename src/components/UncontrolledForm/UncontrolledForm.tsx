import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { GENDER_OPTIONS } from '../../types/form';
import { validateFormValues } from '../../schemas/formSchema';
import { useCountries } from '../../store/countriesStore';
import { useFormSubmissionsStore } from '../../store/formSubmissionsStore';
import { fileToBase64 } from '../../utils/imageToBase64';
import CountryAutocomplete from '../CountryAutocomplete/CountryAutocomplete';
import FieldError from '../FieldError/FieldError';
import PasswordStrength from '../PasswordStrength/PasswordStrength';
import '../../styles/form.css';
import './UncontrolledForm.css';

export interface UncontrolledFormProps {
  onSuccess: () => void;
}

function UncontrolledForm({ onSuccess }: UncontrolledFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const countries = useCountries();
  const addSubmission = useFormSubmissionsStore((state) => state.addSubmission);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [passwordPreview, setPasswordPreview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setPasswordPreview(event.target.value);
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const imageFile = imageInputRef.current?.files?.[0];
    const image = imageFile ?? new File([], 'empty.png');

    const values = {
      name: String(formData.get('name') ?? ''),
      age: String(formData.get('age') ?? ''),
      email: String(formData.get('email') ?? ''),
      gender: String(formData.get('gender') ?? ''),
      acceptedTerms: formData.get('acceptedTerms') === 'on',
      password: String(formData.get('password') ?? ''),
      confirmPassword: String(formData.get('confirmPassword') ?? ''),
      country: String(formData.get('country') ?? ''),
      image,
    };

    const result = validateFormValues(values, countries);

    if (result.success === false) {
      setErrors(result.errors);
      return;
    }

    setIsSubmitting(true);

    try {
      const imageBase64 = await fileToBase64(result.data.image);

      addSubmission({
        source: 'uncontrolled',
        name: result.data.name,
        age: result.data.age,
        email: result.data.email,
        gender: result.data.gender,
        acceptedTerms: result.data.acceptedTerms,
        country: result.data.country,
        imageBase64,
      });

      form.reset();
      setPasswordPreview('');
      setErrors({});
      onSuccess();
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (fieldName: string): string =>
    ['form-field__input', errors[fieldName] ? 'form-field__input--invalid' : '']
      .filter(Boolean)
      .join(' ');

  return (
    <form
      ref={formRef}
      className="uncontrolled-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="form-field">
        <label className="form-field__label" htmlFor="uncontrolled-name">
          Name
        </label>
        <input
          id="uncontrolled-name"
          name="name"
          type="text"
          className={inputClass('name')}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'uncontrolled-name-error' : undefined}
        />
        <FieldError id="uncontrolled-name-error" message={errors.name} />
      </div>

      <div className="form-field">
        <label className="form-field__label" htmlFor="uncontrolled-age">
          Age
        </label>
        <input
          id="uncontrolled-age"
          name="age"
          type="number"
          min="0"
          className={inputClass('age')}
          aria-invalid={Boolean(errors.age)}
          aria-describedby={errors.age ? 'uncontrolled-age-error' : undefined}
        />
        <FieldError id="uncontrolled-age-error" message={errors.age} />
      </div>

      <div className="form-field">
        <label className="form-field__label" htmlFor="uncontrolled-email">
          Email
        </label>
        <input
          id="uncontrolled-email"
          name="email"
          type="email"
          className={inputClass('email')}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={
            errors.email ? 'uncontrolled-email-error' : undefined
          }
        />
        <FieldError id="uncontrolled-email-error" message={errors.email} />
      </div>

      <fieldset className="form-field uncontrolled-form__fieldset">
        <legend className="form-field__label">Gender</legend>
        <div className="form-field__group">
          {GENDER_OPTIONS.map((gender) => (
            <label key={gender} className="form-field__option">
              <input type="radio" name="gender" value={gender} />
              {gender}
            </label>
          ))}
        </div>
        <FieldError id="uncontrolled-gender-error" message={errors.gender} />
      </fieldset>

      <div className="form-field">
        <label className="form-field__label" htmlFor="uncontrolled-password">
          Password
        </label>
        <input
          id="uncontrolled-password"
          name="password"
          type="password"
          className={inputClass('password')}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={
            errors.password ? 'uncontrolled-password-error' : undefined
          }
          onChange={handlePasswordChange}
        />
        <FieldError
          id="uncontrolled-password-error"
          message={errors.password}
        />
        <PasswordStrength password={passwordPreview} />
      </div>

      <div className="form-field">
        <label
          className="form-field__label"
          htmlFor="uncontrolled-confirm-password"
        >
          Confirm password
        </label>
        <input
          id="uncontrolled-confirm-password"
          name="confirmPassword"
          type="password"
          className={inputClass('confirmPassword')}
          aria-invalid={Boolean(errors.confirmPassword)}
          aria-describedby={
            errors.confirmPassword
              ? 'uncontrolled-confirm-password-error'
              : undefined
          }
        />
        <FieldError
          id="uncontrolled-confirm-password-error"
          message={errors.confirmPassword}
        />
      </div>

      <CountryAutocomplete
        id="uncontrolled-country"
        label="Country"
        error={errors.country}
        inputProps={{ name: 'country' }}
      />

      <div className="form-field">
        <label className="form-field__label" htmlFor="uncontrolled-image">
          Profile picture
        </label>
        <input
          ref={imageInputRef}
          id="uncontrolled-image"
          name="image"
          type="file"
          accept="image/png,image/jpeg,.png,.jpg,.jpeg"
          className={inputClass('image')}
          aria-invalid={Boolean(errors.image)}
          aria-describedby={
            errors.image ? 'uncontrolled-image-error' : undefined
          }
        />
        <FieldError id="uncontrolled-image-error" message={errors.image} />
      </div>

      <div className="form-field">
        <div className="form-field__checkbox-row">
          <input id="uncontrolled-terms" name="acceptedTerms" type="checkbox" />
          <label htmlFor="uncontrolled-terms">
            I accept the Terms and Conditions
          </label>
        </div>
        <FieldError
          id="uncontrolled-terms-error"
          message={errors.acceptedTerms}
        />
      </div>

      <div className="form-field__actions">
        <button
          type="submit"
          className="form-field__button form-field__button--primary"
          disabled={isSubmitting}
        >
          Submit
        </button>
      </div>
    </form>
  );
}

export default UncontrolledForm;
