import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Main from './Main';

const noop = (): void => {};

describe('Main', () => {
  it('renders spinner when loading', () => {
    render(
      <Main
        items={[]}
        loading
        error={null}
        detailsId={null}
        onOpenDetails={noop}
      />
    );

    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();
  });

  it('renders error when not loading and error exists', () => {
    render(
      <Main
        items={[]}
        loading={false}
        error="Failed to load"
        detailsId={null}
        onOpenDetails={noop}
      />
    );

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
        detailsId={null}
        onOpenDetails={noop}
      />
    );

    expect(screen.getByText('Spock')).toBeInTheDocument();
    expect(screen.getByText('UID: 1')).toBeInTheDocument();
    expect(
      screen.getByRole('checkbox', { name: 'Select Spock' })
    ).toBeInTheDocument();
  });

  it('renders empty-state message when no items', () => {
    render(
      <Main
        items={[]}
        loading={false}
        error={null}
        detailsId={null}
        onOpenDetails={noop}
      />
    );

    expect(screen.getByText('No results found')).toBeInTheDocument();
  });

  it('calls onCloseDetails when clicking main background', () => {
    const onCloseDetails = vi.fn();

    render(
      <Main
        items={[]}
        loading={false}
        error={null}
        detailsId={null}
        onOpenDetails={noop}
        onCloseDetails={onCloseDetails}
      />
    );

    const main = screen.getByRole('main');
    main.click();

    expect(onCloseDetails).toHaveBeenCalledTimes(1);
  });
});
