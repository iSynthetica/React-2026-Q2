import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Search from './Search';

describe('Search', () => {
  it('renders initial term', () => {
    render(<Search initialTerm="Picard" onSearch={vi.fn()} />);

    const input = screen.getByPlaceholderText(
      'Search by character name…'
    ) as HTMLInputElement;

    expect(input.value).toBe('Picard');
  });

  it('updates input when typing', async () => {
    const user = userEvent.setup();
    render(<Search initialTerm="" onSearch={vi.fn()} />);

    const input = screen.getByPlaceholderText(
      'Search by character name…'
    ) as HTMLInputElement;

    await user.type(input, 'Spock');

    expect(input.value).toBe('Spock');
  });

  it('trims and calls onSearch on button click', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<Search initialTerm="" onSearch={onSearch} />);

    const input = screen.getByRole('textbox', { name: 'Search by character name' });
    await user.type(input, '  Spock  ');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith('Spock');
  });

  it('trims and calls onSearch on Enter press', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<Search initialTerm="" onSearch={onSearch} />);

    const input = screen.getByRole('textbox', { name: 'Search by character name' });
    await user.type(input, '  Uhura  {enter}');

    expect(onSearch).toHaveBeenCalledWith('Uhura');
  });

  it('does not call onSearch if trimmed value equals initialTerm', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<Search initialTerm="Spock" onSearch={onSearch} />);

    const input = screen.getByRole('textbox', { name: 'Search by character name' });
    await user.clear(input);
    await user.type(input, '  Spock  ');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).not.toHaveBeenCalled();
  });
});
