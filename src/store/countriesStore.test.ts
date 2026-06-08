import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { COUNTRIES } from '../constants/countries';
import { useCountriesStore, useCountries } from './countriesStore';

describe('countriesStore', () => {
  it('initializes with the default countries list', () => {
    expect(useCountriesStore.getState().countries).toEqual(COUNTRIES);
  });

  it('exposes countries through useCountries selector', () => {
    const { result } = renderHook(() => useCountries());

    expect(result.current).toEqual(COUNTRIES);
  });

  it('contains values used in form schema tests', () => {
    const { result } = renderHook(() => useCountries());

    expect(result.current).toContain('Canada');
    expect(result.current).toContain('Germany');
    expect(result.current).toContain('United States');
  });
});
