import { describe, it, expect, vi, beforeEach, afterEach, beforeAll } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { ThemeProvider } from './context/ThemeProvider';
import { fetchCharacters } from './services/api';
import type { CharacterListItem, FetchCharactersResult } from './types';
import { QueryClientProvider } from '@tanstack/react-query';
import { createTestQueryClient } from './test/queryTestUtils';

const defaultPage: FetchCharactersResult['page'] = {
  pageNumber: 0,
  totalPages: 1,
};

function mockFetchResult(
  items: CharacterListItem[],
  page: FetchCharactersResult['page'] = defaultPage
): FetchCharactersResult {
  return { items, page };
}

function renderApp(): ReturnType<typeof render> {
  const queryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <MemoryRouter initialEntries={['/?page=1']}>
          <App />
        </MemoryRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

vi.mock('./services/api', () => ({
  fetchCharacters: vi.fn(),
}));

vi.mock('./components/Header/Header', () => ({
  default: ({
    initialTerm,
    onSearch,
  }: {
    initialTerm: string;
    onSearch: (term: string) => void;
  }) => (
    <div>
      <div data-testid="header-term">{initialTerm}</div>
      <button
        data-testid="trigger-search"
        onClick={() => onSearch('  Spock  ')}
      >
        trigger-search
      </button>
    </div>
  ),
}));

vi.mock('./components/Main/Main', () => ({
  default: ({
    items,
    loading,
    error,
  }: {
    items: CharacterListItem[];
    loading: boolean;
    error: string | null;
  }) => (
    <div>
      <div data-testid="main-loading">{String(loading)}</div>
      <div data-testid="main-error">{error ?? ''}</div>
      <div data-testid="main-count">{items.length}</div>
      <div data-testid="main-first-name">{items[0]?.name ?? ''}</div>
    </div>
  ),
}));

vi.mock('./components/ErrorTrigger/ErrorTrigger', () => ({
  default: () => null,
}));

vi.mock('./components/AppTopBar/AppTopBar', () => ({
  default: () => null,
}));

const mockedFetchCharacters = vi.mocked(fetchCharacters);
const localStorageMock = {
  getItem: vi.fn<(key: string) => string | null>(),
  setItem: vi.fn<(key: string, value: string) => void>(),
  removeItem: vi.fn<(key: string) => void>(),
  clear: vi.fn<() => void>(),
};

describe('App', () => {
  beforeAll(() => {
    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
      configurable: true,
    });
  });

  beforeEach(() => {
    mockedFetchCharacters.mockReset();
    localStorageMock.getItem.mockReset();
    localStorageMock.setItem.mockReset();
    localStorageMock.removeItem.mockReset();
    localStorageMock.clear.mockReset();
    localStorageMock.getItem.mockReturnValue(null);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('reads initial term from localStorage and fetches on mount', async () => {
    localStorageMock.getItem.mockReturnValue('  Kirk  ');
    mockedFetchCharacters.mockResolvedValue(mockFetchResult([]));
    renderApp();
    expect(screen.getByTestId('main-loading')).toHaveTextContent('true');
    expect(screen.getByTestId('header-term')).toHaveTextContent('Kirk');
    await waitFor(() => {
      expect(mockedFetchCharacters).toHaveBeenCalledWith('Kirk', 0);
    });
    await waitFor(() => {
      expect(screen.getByTestId('main-loading')).toHaveTextContent('false');
    });
  });

  it('updates items after successful fetch', async () => {
    mockedFetchCharacters.mockResolvedValueOnce(
      mockFetchResult([{ uid: '1', name: 'Spock', description: 'Vulcan' }])
    );

    renderApp();

    await waitFor(() => {
      expect(screen.getByTestId('main-count')).toHaveTextContent('1');
      expect(screen.getByTestId('main-first-name')).toHaveTextContent('Spock');
    });
  });

  it('shows error and clears items on failed fetch', async () => {
    mockedFetchCharacters.mockRejectedValueOnce(new Error('API failed'));

    renderApp();

    await waitFor(() => {
      expect(screen.getByTestId('main-error')).toHaveTextContent('API failed');
      expect(screen.getByTestId('main-count')).toHaveTextContent('0');
      expect(screen.getByTestId('main-loading')).toHaveTextContent('false');
    });
  });

  it('persists trimmed term and fetches when search is triggered', async () => {
    mockedFetchCharacters
      .mockResolvedValueOnce(mockFetchResult([]))
      .mockResolvedValueOnce(
        mockFetchResult([{ uid: '2', name: 'Spock', description: 'Desc' }])
      );

    renderApp();

    await waitFor(() => {
      expect(mockedFetchCharacters).toHaveBeenCalledTimes(1);
    });

    await userEvent.click(screen.getByTestId('trigger-search'));

    await waitFor(() => {
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'searchTerm',
        'Spock'
      );
      expect(mockedFetchCharacters).toHaveBeenLastCalledWith('Spock', 0);
      expect(screen.getByTestId('header-term')).toHaveTextContent('Spock');
    });
  });
});
