import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Card from './Card';
import { useSelectionStore } from '../../store/selectionStore';

const spock = {
  uid: '1',
  name: 'Spock',
  description: 'Vulcan science officer',
};

function resetStore(): void {
  useSelectionStore.setState({ selectedByUid: {} });
}

describe('Card', () => {
  beforeEach(() => {
    resetStore();
  });

  it('clicking checkbox toggles selection without opening details', async () => {
    const user = userEvent.setup();
    const onOpenDetails = vi.fn();

    render(
      <ul>
        <Card
          name={spock.name}
          uid={spock.uid}
          description={spock.description}
          onOpenDetails={onOpenDetails}
        />
      </ul>
    );

    const checkbox = screen.getByRole('checkbox', { name: 'Select Spock' });
    await user.click(checkbox);

    expect(useSelectionStore.getState().selectedByUid[spock.uid]).toEqual(
      spock
    );
    expect(onOpenDetails).not.toHaveBeenCalled();
  });

  it('clicking card body opens details without changing selection', async () => {
    const user = userEvent.setup();
    const onOpenDetails = vi.fn();

    render(
      <ul>
        <Card
          name={spock.name}
          uid={spock.uid}
          description={spock.description}
          onOpenDetails={onOpenDetails}
        />
      </ul>
    );

    await user.click(screen.getByText('Spock'));

    expect(onOpenDetails).toHaveBeenCalledWith(spock.uid);
    expect(useSelectionStore.getState().selectedByUid).toEqual({});
  });

  it('applies checked styling independently from active details styling', () => {
    useSelectionStore.getState().toggleSelected(spock);

    const { container, rerender } = render(
      <ul>
        <Card
          name={spock.name}
          uid={spock.uid}
          description={spock.description}
          isActiveDetails={false}
          onOpenDetails={vi.fn()}
        />
      </ul>
    );

    expect(container.querySelector('.card--checked')).toBeInTheDocument();
    expect(
      container.querySelector('.card--active-details')
    ).not.toBeInTheDocument();

    rerender(
      <ul>
        <Card
          name={spock.name}
          uid={spock.uid}
          description={spock.description}
          isActiveDetails
          onOpenDetails={vi.fn()}
        />
      </ul>
    );

    expect(container.querySelector('.card--checked')).toBeInTheDocument();
    expect(
      container.querySelector('.card--active-details')
    ).toBeInTheDocument();
  });

  it('unchecking removes item from store', async () => {
    const user = userEvent.setup();
    useSelectionStore.getState().toggleSelected(spock);

    render(
      <ul>
        <Card
          name={spock.name}
          uid={spock.uid}
          description={spock.description}
          onOpenDetails={vi.fn()}
        />
      </ul>
    );

    await user.click(screen.getByRole('checkbox', { name: 'Select Spock' }));

    expect(useSelectionStore.getState().selectedByUid).toEqual({});
  });
});
