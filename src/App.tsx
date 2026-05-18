import { useEffect, useState } from 'react';
import { fetchCharacters } from './services/api';
import { useLocalStorage } from './hooks/useLocalStorage';
import { type CharacterListItem } from './types';
import Header from './components/Header/Header';
import Main from './components/Main/Main';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import ErrorTrigger from './components/ErrorTrigger/ErrorTrigger';
import './App.css';

const LS_KEY = 'searchTerm';
const LOADING_SIMULATION_MS = 250;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function App() {
  const [searchTerm, setSearchTerm] = useLocalStorage(LS_KEY, '');
  const [items, setItems] = useState<CharacterListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async (): Promise<void> => {
      try {
        await delay(LOADING_SIMULATION_MS);
        if (cancelled) return;

        const nextItems = await fetchCharacters(searchTerm);
        if (cancelled) return;

        setItems(nextItems);
        setError(null);
        setLoading(false);
      } catch (err) {
        if (cancelled) return;

        const message =
          err instanceof Error ? err.message : 'Something went wrong';
        setError(message);
        setItems([]);
        setLoading(false);
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [searchTerm]);

  const handleSearch = (term: string): void => {
    const trimmed = term.trim();
    setLoading(true);
    setError(null);
    setSearchTerm(trimmed);
  };

  return (
    <div className="app">
      <ErrorBoundary>
        <Header initialTerm={searchTerm} onSearch={handleSearch} />
        <Main items={items} loading={loading} error={error} />
        <ErrorTrigger />
      </ErrorBoundary>
    </div>
  );
}

export default App;
