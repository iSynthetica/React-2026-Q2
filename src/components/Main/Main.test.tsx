import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Main from './Main';

describe('Main', () => {
  it('renders spinner when loading', () => {
    const { container } = render(<Main items={[]} loading error={null} />);

    expect(container.querySelector('.spinner-overlay')).toBeInTheDocument();
  });

  it('renders error when not loading and error exists', () => {
    render(<Main items={[]} loading={false} error="Failed to load" />);

    expect(screen.getByText('Failed to load')).toBeInTheDocument();
  });

  it('renders list content when not loading and no error', () => {
    render(
      <Main
        items={[
          { uid: '1', name: 'Spock', description: 'Vulcan science officer' },
        ]}
        loading={false}
        error={null}
      />
    );

    expect(screen.getByText('Spock')).toBeInTheDocument();
    expect(screen.getByText('UID: 1')).toBeInTheDocument();
  });

  it('renders empty-state message when no items', () => {
    render(<Main items={[]} loading={false} error={null} />);

    expect(screen.getByText('No results found')).toBeInTheDocument();
  });
});
