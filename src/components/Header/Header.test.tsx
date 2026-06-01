import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Header from './Header';

function renderHeader(
  props: {
    initialTerm?: string;
    onSearch?: (term: string) => void;
    onRefresh?: () => void;
  } = {}
) {
  const { initialTerm = '', onSearch = () => {}, onRefresh } = props;

  return render(
    <MemoryRouter>
      <Header
        initialTerm={initialTerm}
        onSearch={onSearch}
        onRefresh={onRefresh}
      />
    </MemoryRouter>
  );
}

describe('Header', () => {
  it('renders page title', () => {
    renderHeader();

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Star Trek characters (STAPI)'
    );
  });

  it('renders navigation links to home and about', () => {
    renderHeader();

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'href',
      '/'
    );
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute(
      'href',
      '/about'
    );
  });

  it('passes initial term to search input', () => {
    renderHeader({ initialTerm: 'Spock' });

    expect(
      screen.getByRole('textbox', { name: 'Search by character name' })
    ).toHaveValue('Spock');
  });

  it('calls onSearch when user submits search from header', async () => {
    const onSearch = vi.fn();
    const user = userEvent.setup();

    renderHeader({ onSearch });

    const input = screen.getByRole('textbox', {
      name: 'Search by character name',
    });
    await user.type(input, 'Kirk');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('Kirk');
  });

  it('calls onRefresh when refresh button is clicked', async () => {
    const onRefresh = vi.fn();
    const user = userEvent.setup();
    renderHeader({ onRefresh });
    await user.click(screen.getByRole('button', { name: 'Refresh data' }));
    expect(onRefresh).toHaveBeenCalledTimes(1);
  });
});
