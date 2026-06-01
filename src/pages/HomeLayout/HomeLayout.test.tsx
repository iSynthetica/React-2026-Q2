import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import HomeLayout from './HomeLayout';
import { fetchCharacters } from '../../services/api';
import { createTestQueryClient } from '../../test/queryTestUtils';
import type { FetchCharactersResult } from '../../types';

vi.mock('../../services/api', () => ({
  fetchCharacters: vi.fn(),
}));

vi.mock('../../components/ErrorTrigger/ErrorTrigger', () => ({
  default: () => null,
}));

const mockedFetchCharacters = vi.mocked(fetchCharacters);

const localStorageMock = {
  getItem: vi.fn<(key: string) => string | null>(),
  setItem: vi.fn<(key: string, value: string) => void>(),
  removeItem: vi.fn<(key: string) => void>(),
  clear: vi.fn<() => void>(),
};

function pageResult(
  name: string,
  uid: string,
  apiPageNumber: number
): FetchCharactersResult {
  return {
    items: [{ uid, name, description: `${name} description` }],
    page: { pageNumber: apiPageNumber, totalPages: 3 },
  };
}

function renderHomeLayout(initialEntry = '/?page=1') {
  const queryClient = createTestQueryClient();

  return {
    queryClient,
    ...render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={[initialEntry]}>
          <Routes>
            <Route path="/" element={<HomeLayout />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    ),
  };
}

describe('HomeLayout', () => {
  beforeAll(() => {
    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
      configurable: true,
    });
  });

  beforeEach(() => {
    mockedFetchCharacters.mockReset();
    localStorageMock.getItem.mockReturnValue('');
    localStorageMock.setItem.mockReset();

    mockedFetchCharacters.mockImplementation(async (_term, page) => {
      if (page === 0) {
        return pageResult('PageOne', 'uid-1', 0);
      }
      if (page === 1) {
        return pageResult('PageTwo', 'uid-2', 1);
      }
      return pageResult('PageThree', 'uid-3', 2);
    });
  });

  it('shows loading then list data', async () => {
    renderHomeLayout();

    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('PageOne')).toBeInTheDocument();
    });

    expect(mockedFetchCharacters).toHaveBeenCalledWith('', 0);
  });

  it('shows error when query fails', async () => {
    mockedFetchCharacters.mockRejectedValue(
      new Error('Error 500: Failed to load characters')
    );

    renderHomeLayout();

    await waitFor(() => {
      expect(
        screen.getByText('Error 500: Failed to load characters')
      ).toBeInTheDocument();
    });
  });

  it('caches pages and refetches on refresh', async () => {
    const user = userEvent.setup();

    renderHomeLayout();

    await waitFor(() => {
      expect(screen.getByText('PageOne')).toBeInTheDocument();
    });
    expect(mockedFetchCharacters).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Next page' }));

    await waitFor(() => {
      expect(screen.getByText('PageTwo')).toBeInTheDocument();
    });
    expect(mockedFetchCharacters).toHaveBeenCalledTimes(2);

    await user.click(screen.getByRole('button', { name: 'Previous page' }));

    await waitFor(() => {
      expect(screen.getByText('PageOne')).toBeInTheDocument();
    });
    expect(mockedFetchCharacters).toHaveBeenCalledTimes(2);

    await user.click(screen.getByRole('button', { name: 'Refresh data' }));

    await waitFor(() => {
      expect(mockedFetchCharacters).toHaveBeenCalledTimes(3);
    });
  });

  it('fetches again when search term changes', async () => {
    const user = userEvent.setup();

    renderHomeLayout();

    await waitFor(() => {
      expect(screen.getByText('PageOne')).toBeInTheDocument();
    });

    const input = screen.getByRole('textbox', {
      name: 'Search by character name',
    });
    await user.clear(input);
    await user.type(input, 'Spock');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    await waitFor(() => {
      expect(mockedFetchCharacters).toHaveBeenLastCalledWith('Spock', 0);
    });

    expect(mockedFetchCharacters.mock.calls.length).toBeGreaterThanOrEqual(2);
  });
});
