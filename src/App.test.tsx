import { describe, it, expect, vi, beforeEach, afterEach, beforeAll } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { fetchCharacters } from './services/api';
import type { CharacterListItem } from './types';

vi.mock('./services/api', () => ({
  fetchCharacters: vi.fn(),
}));

// Keep App tests focused on App state/data flow.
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
    mockedFetchCharacters.mockResolvedValueOnce([]);

    render(<App />);

    // loading starts immediately
    expect(screen.getByTestId('main-loading')).toHaveTextContent('true');
    expect(screen.getByTestId('header-term')).toHaveTextContent('Kirk');

    await waitFor(() => {
      expect(mockedFetchCharacters).toHaveBeenCalledWith('Kirk');
    });

    expect(screen.getByTestId('main-loading')).toHaveTextContent('false');
  });

  it('updates items after successful fetch', async () => {
    mockedFetchCharacters.mockResolvedValueOnce([
      { uid: '1', name: 'Spock', description: 'Vulcan' },
    ]);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByTestId('main-count')).toHaveTextContent('1');
      expect(screen.getByTestId('main-first-name')).toHaveTextContent('Spock');
    });
  });

  it('shows error and clears items on failed fetch', async () => {
    mockedFetchCharacters.mockRejectedValueOnce(new Error('API failed'));

    render(<App />);

    await waitFor(() => {
      expect(screen.getByTestId('main-error')).toHaveTextContent('API failed');
      expect(screen.getByTestId('main-count')).toHaveTextContent('0');
      expect(screen.getByTestId('main-loading')).toHaveTextContent('false');
    });
  });

  it('persists trimmed term and fetches when search is triggered', async () => {
    mockedFetchCharacters
      .mockResolvedValueOnce([]) // initial mount fetch
      .mockResolvedValueOnce([
        { uid: '2', name: 'Spock', description: 'Desc' },
      ]); // search fetch

    render(<App />);

    // flush initial fetch
    await waitFor(() => {
      expect(mockedFetchCharacters).toHaveBeenCalledTimes(1);
    });

    await userEvent.click(screen.getByTestId('trigger-search'));

    await waitFor(() => {
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'searchTerm',
        'Spock'
      );
      expect(mockedFetchCharacters).toHaveBeenLastCalledWith('Spock');
      expect(screen.getByTestId('header-term')).toHaveTextContent('Spock');
    });
  });
});
