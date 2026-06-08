import { type InputHTMLAttributes } from 'react';
import { useCountries } from '../../store/countriesStore';
import FieldError from '../FieldError/FieldError';
import '../../styles/form.css';
import './CountryAutocomplete.css';

export interface CountryAutocompleteProps {
  id: string;
  label: string;
  error?: string;
  inputProps: InputHTMLAttributes<HTMLInputElement>;
}

function CountryAutocomplete({
  id,
  label,
  error,
  inputProps,
}: CountryAutocompleteProps) {
  const countries = useCountries();
  const listId = `${id}-list`;
  const errorId = `${id}-error`;
  const inputClassName = [
    'form-field__input',
    error ? 'form-field__input--invalid' : '',
    inputProps.className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="form-field country-autocomplete">
      <label className="form-field__label" htmlFor={id}>
        {label}
      </label>
      <input
        {...inputProps}
        id={id}
        list={listId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={inputClassName}
        autoComplete="off"
      />
      <datalist id={listId}>
        {countries.map((country) => (
          <option key={country} value={country} />
        ))}
      </datalist>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

export default CountryAutocomplete;
