import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CardList from './CardList';
import { useSelectionStore } from '../../store/selectionStore';

const items = [
  { uid: '1', name: 'Spock', description: 'Vulcan science officer' },
  { uid: '2', name: 'Kirk', description: 'Captain' },
];

function resetStore(): void {
  useSelectionStore.setState({ selectedByUid: {} });
}

describe('CardList', () => {
  beforeEach(() => {
    resetStore();
  });

  it('uses store for checked state, not detailsId', async () => {
    const user = userEvent.setup();
    const onOpenDetails = vi.fn();

    render(
      <CardList items={items} detailsId="2" onOpenDetails={onOpenDetails} />
    );

    const spockCheckbox = screen.getByRole('checkbox', {
      name: 'Select Spock',
    });
    const kirkCheckbox = screen.getByRole('checkbox', { name: 'Select Kirk' });

    expect(spockCheckbox).not.toBeChecked();
    expect(kirkCheckbox).not.toBeChecked();

    await user.click(spockCheckbox);

    expect(spockCheckbox).toBeChecked();
    expect(kirkCheckbox).not.toBeChecked();
    expect(onOpenDetails).not.toHaveBeenCalled();
  });

  it('keeps checkbox selection after unmount and remount', async () => {
    const user = userEvent.setup();
    const onOpenDetails = vi.fn();

    const { unmount } = render(
      <CardList items={items} detailsId={null} onOpenDetails={onOpenDetails} />
    );

    await user.click(screen.getByRole('checkbox', { name: 'Select Spock' }));
    unmount();

    render(
      <CardList items={items} detailsId={null} onOpenDetails={onOpenDetails} />
    );

    expect(
      screen.getByRole('checkbox', { name: 'Select Spock' })
    ).toBeChecked();
    expect(useSelectionStore.getState().selectedByUid['1']).toEqual(items[0]);
  });
});
