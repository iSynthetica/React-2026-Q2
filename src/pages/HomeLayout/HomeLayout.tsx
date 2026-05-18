import { useEffect, useState } from 'react';
import { Outlet, useSearchParams } from 'react-router-dom';
import { fetchCharacters } from '../../services/api';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { type CharacterListItem } from '../../types';
import {
  getDetailsIdFromSearchParams,
  PAGE_PARAM,
} from '../../utils/searchParams';
import Header from '../../components/Header/Header';
import Main from '../../components/Main/Main';
import ErrorTrigger from '../../components/ErrorTrigger/ErrorTrigger';
import '../../App.css';
import './HomeLayout.css';

const LS_KEY = 'searchTerm';
const LOADING_SIMULATION_MS = 250;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function HomeLayout() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useLocalStorage(LS_KEY, '');
  const [items, setItems] = useState<CharacterListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const detailsId = getDetailsIdFromSearchParams(searchParams);
  const isSplitView = detailsId !== null;

  useEffect(() => {
    if (searchParams.get(PAGE_PARAM)) return;

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set(PAGE_PARAM, '1');
        return next;
      },
      { replace: true }
    );
  }, [searchParams, setSearchParams]);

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
    <div className={`home-layout ${isSplitView ? 'home-layout--split' : ''}`}>
      <div className="home-layout__list app">
        <Header initialTerm={searchTerm} onSearch={handleSearch} />
        <Main items={items} loading={loading} error={error} />
        <ErrorTrigger />
      </div>
      <div className="home-layout__detail">
        <Outlet />
      </div>
    </div>
  );
}

export default HomeLayout;
