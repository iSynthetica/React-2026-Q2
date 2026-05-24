import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SelectedItemsFlyout from './SelectedItemsFlyout';
import { useSelectionStore } from '../../store/selectionStore';
import { toCsv } from '../../utils/csv';
import { downloadTextAsFile } from '../../utils/download';

vi.mock('../../utils/csv', () => ({
  toCsv: vi.fn(() => 'mock-csv-content'),
  buildDetailsUrl: vi.fn((uid: string) => `http://test/?details=${uid}`),
}));

vi.mock('../../utils/download', () => ({
  downloadTextAsFile: vi.fn(),
}));

const mockedToCsv = vi.mocked(toCsv);
const mockedDownloadTextAsFile = vi.mocked(downloadTextAsFile);

const spock = {
  uid: '1',
  name: 'Spock',
  description: 'Vulcan science officer',
};

const kirk = {
  uid: '2',
  name: 'Kirk',
  description: 'Captain',
};

function resetStore(): void {
  useSelectionStore.setState({ selectedByUid: {} });
}

describe('SelectedItemsFlyout', () => {
  beforeEach(() => {
    resetStore();
    mockedToCsv.mockClear();
    mockedDownloadTextAsFile.mockClear();
  });

  it('is hidden when no items are selected', () => {
    render(<SelectedItemsFlyout />);

    expect(
      screen.queryByRole('contentinfo', { name: 'Selected items' })
    ).not.toBeInTheDocument();
  });

  it('shows the selected count when items are selected', () => {
    useSelectionStore.getState().toggleSelected(spock);
    useSelectionStore.getState().toggleSelected(kirk);

    render(<SelectedItemsFlyout />);

    expect(
      screen.getByRole('contentinfo', { name: 'Selected items' })
    ).toBeInTheDocument();
    expect(screen.getByText('2 items selected')).toBeInTheDocument();
  });

  it('shows singular label for one selected item', () => {
    useSelectionStore.getState().toggleSelected(spock);

    render(<SelectedItemsFlyout />);

    expect(screen.getByText('1 item selected')).toBeInTheDocument();
  });

  it('clears selections and hides flyout when Unselect all is clicked', async () => {
    const user = userEvent.setup();
    useSelectionStore.getState().toggleSelected(spock);

    render(<SelectedItemsFlyout />);

    await user.click(screen.getByRole('button', { name: 'Unselect all' }));

    expect(useSelectionStore.getState().selectedByUid).toEqual({});
    expect(
      screen.queryByRole('contentinfo', { name: 'Selected items' })
    ).not.toBeInTheDocument();
  });

  it('downloads selected items as CSV with count-based filename', async () => {
    const user = userEvent.setup();
    useSelectionStore.getState().toggleSelected(spock);
    useSelectionStore.getState().toggleSelected(kirk);

    render(<SelectedItemsFlyout />);

    await user.click(screen.getByRole('button', { name: 'Download' }));

    expect(mockedToCsv).toHaveBeenCalledWith([spock, kirk]);
    expect(mockedDownloadTextAsFile).toHaveBeenCalledWith(
      'mock-csv-content',
      '2_items.csv'
    );
  });
});
