import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Header from './Header';

describe('Header', () => {
  it('renders page title', () => {
    render(<Header initialTerm="" onSearch={() => {}} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Star Trek characters (STAPI)'
    );
  });

  it('passes initial term to search input', () => {
    render(<Header initialTerm="Spock" onSearch={() => {}} />);

    expect(
      screen.getByRole('textbox', { name: 'Search by character name' })
    ).toHaveValue('Spock');
  });

  it('calls onSearch when user submits search from header', async () => {
    const onSearch = vi.fn();
    const user = userEvent.setup();

    render(<Header initialTerm="" onSearch={onSearch} />);

    const input = screen.getByRole('textbox', {
      name: 'Search by character name',
    });
    await user.type(input, 'Kirk');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('Kirk');
  });
});
