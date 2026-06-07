import { create } from 'zustand';
import { COUNTRIES } from '../constants/countries';

interface CountriesState {
  countries: readonly string[];
}

export const useCountriesStore = create<CountriesState>(() => ({
  countries: COUNTRIES,
}));

export function useCountries(): readonly string[] {
  return useCountriesStore((state) => state.countries);
}
