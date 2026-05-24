import { useEffect, useState } from 'react';
import { Outlet, useSearchParams } from 'react-router-dom';
import { fetchCharacters } from '../../services/api';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { type CharacterListItem } from '../../types';
import {
  apiToPage,
  clearDetailsInSearchParams,
  getDetailsIdFromSearchParams,
  getPageFromSearchParams,
  PAGE_PARAM,
  pageToApi,
  setDetailsInSearchParams,
  setPageInSearchParams,
} from '../../utils/searchParams';
import Header from '../../components/Header/Header';
import Main from '../../components/Main/Main';
import Pagination from '../../components/Pagination/Pagination';
import ErrorTrigger from '../../components/ErrorTrigger/ErrorTrigger';
import SelectedItemsFlyout from '../../components/SelectedItemsFlyout/SelectedItemsFlyout';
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
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const currentPage = getPageFromSearchParams(searchParams);
  const apiPage = pageToApi(currentPage);
  const detailsId = getDetailsIdFromSearchParams(searchParams);
  const isSplitView = detailsId !== null;

  useEffect(() => {
    if (searchParams.get(PAGE_PARAM)) return;

    setSearchParams((prev) => setPageInSearchParams(prev, 1), {
      replace: true,
    });
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    let cancelled = false;

    const load = async (): Promise<void> => {
      setLoading(true);
      setError(null);

      try {
        await delay(LOADING_SIMULATION_MS);
        if (cancelled) return;

        const { items: nextItems, page } = await fetchCharacters(
          searchTerm,
          apiPage
        );
        if (cancelled) return;

        setItems(nextItems);
        setTotalPages(page.totalPages);

        const urlPage = apiToPage(page.pageNumber);
        if (urlPage !== currentPage) {
          setSearchParams((prev) => setPageInSearchParams(prev, urlPage), {
            replace: true,
          });
        }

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
  }, [searchTerm, apiPage, currentPage, setSearchParams]);

  useEffect(() => {
    if (loading || error) return;
    if (currentPage <= totalPages) return;

    setSearchParams(
      (prev) => setPageInSearchParams(prev, totalPages, { clearDetails: true }),
      { replace: true }
    );
  }, [loading, error, currentPage, totalPages, setSearchParams]);

  const handleSearch = (term: string): void => {
    const trimmed = term.trim();
    setSearchTerm(trimmed);

    setSearchParams(
      (prev) => setPageInSearchParams(prev, 1, { clearDetails: true }),
      { replace: true }
    );
  };

  const handlePageChange = (page: number): void => {
    setSearchParams(
      (prev) => setPageInSearchParams(prev, page, { clearDetails: true }),
      { replace: true }
    );
  };

  const handleOpenDetails = (uid: string): void => {
    setSearchParams((prev) => setDetailsInSearchParams(prev, uid), {
      replace: true,
    });
  };

  const handleCloseDetails = (): void => {
    setSearchParams((prev) => clearDetailsInSearchParams(prev), {
      replace: true,
    });
  };

  return (
    <div className={`home-layout ${isSplitView ? 'home-layout--split' : ''}`}>
      <div className="home-layout__list app">
        <Header initialTerm={searchTerm} onSearch={handleSearch} />
        <Main
          items={items}
          loading={loading}
          error={error}
          detailsId={detailsId}
          onOpenDetails={handleOpenDetails}
          onCloseDetails={detailsId ? handleCloseDetails : undefined}
        />
        {!loading && !error && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
        <SelectedItemsFlyout />
        <ErrorTrigger />
      </div>
      <div className="home-layout__detail">
        <Outlet />
      </div>
    </div>
  );
}

export default HomeLayout;