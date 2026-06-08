import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import CountryAutocomplete from './CountryAutocomplete';

describe('CountryAutocomplete', () => {
  it('renders label, input, and datalist options from the store', () => {
    render(
      <CountryAutocomplete
        id="country"
        label="Country"
        inputProps={{ name: 'country' }}
      />
    );

    expect(screen.getByLabelText('Country')).toBeInTheDocument();
    expect(screen.getByLabelText('Country')).toHaveAttribute(
      'list',
      'country-list'
    );

    const options = document
      .getElementById('country-list')
      ?.querySelectorAll('option');
    expect(options?.length).toBeGreaterThan(0);
  });

  it('shows validation error and invalid state', () => {
    render(
      <CountryAutocomplete
        id="country"
        label="Country"
        error="Country must be selected from the list"
        inputProps={{ name: 'country' }}
      />
    );

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Country must be selected from the list'
    );
    expect(screen.getByLabelText('Country')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
  });

  it('supports react-hook-form register props', () => {
    render(
      <CountryAutocomplete
        id="country-rhf"
        label="Country"
        inputProps={{ name: 'country', onChange: vi.fn(), onBlur: vi.fn() }}
      />
    );

    expect(screen.getByLabelText('Country')).toHaveAttribute('name', 'country');
  });
});
