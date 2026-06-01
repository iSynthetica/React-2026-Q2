import { useEffect } from 'react';
import { Outlet, useSearchParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { useCharactersQuery } from '../../hooks/queries/useCharactersQuery';
import { useLocalStorage } from '../../hooks/useLocalStorage';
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
import { queryKeys } from '../../utils/queryKeys';
import Header from '../../components/Header/Header';
import Main from '../../components/Main/Main';
import Pagination from '../../components/Pagination/Pagination';
import ErrorTrigger from '../../components/ErrorTrigger/ErrorTrigger';
import SelectedItemsFlyout from '../../components/SelectedItemsFlyout/SelectedItemsFlyout';
import '../../App.css';
import './HomeLayout.css';

const LS_KEY = 'searchTerm';

function HomeLayout() {
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useLocalStorage(LS_KEY, '');

  const currentPage = getPageFromSearchParams(searchParams);
  const apiPage = pageToApi(currentPage);
  const detailsId = getDetailsIdFromSearchParams(searchParams);
  const isSplitView = detailsId !== null;

  const { items, totalPages, pageNumber, isLoading, isFetching, error } =
    useCharactersQuery(searchTerm, apiPage);

  const loading = isLoading || isFetching;
  const errorMessage = error?.message ?? null;

  useEffect(() => {
    if (searchParams.get(PAGE_PARAM)) return;

    setSearchParams((prev) => setPageInSearchParams(prev, 1), {
      replace: true,
    });
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    if (loading || errorMessage) return;

    const urlPage = apiToPage(pageNumber);
    if (urlPage !== currentPage) {
      setSearchParams((prev) => setPageInSearchParams(prev, urlPage), {
        replace: true,
      });
    }
  }, [loading, errorMessage, pageNumber, currentPage, setSearchParams]);

  useEffect(() => {
    if (loading || errorMessage) return;
    if (currentPage <= totalPages) return;

    setSearchParams(
      (prev) => setPageInSearchParams(prev, totalPages, { clearDetails: true }),
      { replace: true }
    );
  }, [loading, errorMessage, currentPage, totalPages, setSearchParams]);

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

  const handleRefresh = (): void => {
    void queryClient.invalidateQueries({
      queryKey: queryKeys.characters(searchTerm, apiPage),
    });

    if (detailsId) {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.character(detailsId),
      });
    }
  };

  return (
    <div className={`home-layout ${isSplitView ? 'home-layout--split' : ''}`}>
      <div className="home-layout__list app">
        <Header
          initialTerm={searchTerm}
          onSearch={handleSearch}
          onRefresh={handleRefresh}
        />
        <Main
          items={items}
          loading={loading}
          error={errorMessage}
          detailsId={detailsId}
          onOpenDetails={handleOpenDetails}
          onCloseDetails={detailsId ? handleCloseDetails : undefined}
        />
        {!loading && !errorMessage && (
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
