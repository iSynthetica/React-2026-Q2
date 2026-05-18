import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import CharacterDetails from './CharacterDetails';
import { fetchCharacterByUid } from '../../services/api';

vi.mock('../../services/api', () => ({
  fetchCharacterByUid: vi.fn(),
}));

const mockedFetchCharacterByUid = vi.mocked(fetchCharacterByUid);

function renderDetails(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <CharacterDetails />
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
    mockedFetchCharacterByUid.mockResolvedValueOnce({
      uid: 'abc',
      name: 'Spock',
      description: 'Vulcan',
      performerCount: 1,
      episodeCount: 2,
      occupationNames: ['Science Officer'],
    });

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
      uid: 'abc',
      name: 'Spock',
      description: 'Vulcan',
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
});
