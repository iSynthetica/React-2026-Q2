import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import CharacterDetails from './CharacterDetails';
import { fetchCharacterByUid } from '../../services/api';
import { type CharacterDetail } from '../../types';
import { createQueryWrapper } from '../../test/queryTestUtils';
import { QueryClientProvider } from '@tanstack/react-query';


vi.mock('../../services/api', () => ({
  fetchCharacterByUid: vi.fn(),
}));

const mockedFetchCharacterByUid = vi.mocked(fetchCharacterByUid);

const detail: CharacterDetail = {
  uid: 'abc',
  name: 'Spock',
  description: 'Vulcan',
  performerCount: 1,
  episodeCount: 2,
  occupationNames: ['Science Officer'],
};

function renderDetails(initialEntry: string) {
  const { Wrapper } = createQueryWrapper();

  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Wrapper>
        <CharacterDetails />
      </Wrapper>
    </MemoryRouter>
  );
}

describe('CharacterDetails', () => {
  beforeEach(() => {
    mockedFetchCharacterByUid.mockReset();
  });

  it('renders nothing when details param is absent', () => {
    const { container } = renderDetails('/?page=1');

    expect(container).toBeEmptyDOMElement();
  });

  it('shows spinner then character data', async () => {
    mockedFetchCharacterByUid.mockResolvedValueOnce(detail);

    renderDetails('/?page=1&details=abc');

    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Spock')).toBeInTheDocument();
    });

    expect(mockedFetchCharacterByUid).toHaveBeenCalledWith('abc');
    expect(screen.getByText('Performers: 1')).toBeInTheDocument();
  });

  it('shows error when fetch fails', async () => {
    mockedFetchCharacterByUid.mockRejectedValueOnce(new Error('Not found'));

    renderDetails('/?page=1&details=abc');

    await waitFor(() => {
      expect(screen.getByText('Not found')).toBeInTheDocument();
    });
  });

  it('close button removes details from url', async () => {
    mockedFetchCharacterByUid.mockResolvedValueOnce({
      ...detail,
      performerCount: 0,
      episodeCount: 0,
      occupationNames: [],
    });

    const user = userEvent.setup();

    renderDetails('/?page=1&details=abc');

    await waitFor(() => {
      expect(screen.getByText('Spock')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: 'Close details' }));

    await waitFor(() => {
      expect(screen.queryByText('Spock')).not.toBeInTheDocument();
    });
  });

  it('refetches when refresh is clicked', async () => {
    mockedFetchCharacterByUid.mockResolvedValue(detail);

    const user = userEvent.setup();

    renderDetails('/?page=1&details=abc');

    await waitFor(() => {
      expect(screen.getByText('Spock')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: 'Refresh details' }));

    await waitFor(() => {
      expect(mockedFetchCharacterByUid).toHaveBeenCalledTimes(2);
    });
  });

  it('reuses cache when remounting with the same details id', async () => {
    mockedFetchCharacterByUid.mockResolvedValue(detail);

    const { Wrapper, queryClient } = createQueryWrapper();

    const { unmount } = render(
      <MemoryRouter initialEntries={['/?page=1&details=abc']}>
        <Wrapper>
          <CharacterDetails />
        </Wrapper>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Spock')).toBeInTheDocument();
    });

    expect(mockedFetchCharacterByUid).toHaveBeenCalledTimes(1);
    unmount();

    render(
      <MemoryRouter initialEntries={['/?page=1&details=abc']}>
        <QueryClientProvider client={queryClient}>
          <CharacterDetails />
        </QueryClientProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Spock')).toBeInTheDocument();
    });

    expect(mockedFetchCharacterByUid).toHaveBeenCalledTimes(1);
  });
});
