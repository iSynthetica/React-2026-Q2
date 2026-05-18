import { useCallback, useState } from 'react';

export function useLocalStorage(
  key: string,
  initialValue = ''
): [string, (value: string) => void] {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      return (localStorage.getItem(key) ?? initialValue).trim();
    } catch {
      return initialValue.trim();
    }
  });

  const setValue = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      try {
        localStorage.setItem(key, trimmed);
      } catch {
        // no error logging
      }
      setStoredValue(trimmed);
    },
    [key]
  );

  return [storedValue, setValue];
}
