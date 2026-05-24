import {
  useSelectedCount,
  useSelectedItems,
  useSelectionStore,
} from '../../store/selectionStore';
import { toCsv } from '../../utils/csv';
import { downloadTextAsFile } from '../../utils/download';
import './SelectedItemsFlyout.css';

function SelectedItemsFlyout() {
  const selectedCount = useSelectedCount();
  const selectedItems = useSelectedItems();
  const clearSelected = useSelectionStore((state) => state.clearSelected);

  if (selectedCount === 0) {
    return null;
  }

  const handleDownload = (): void => {
    downloadTextAsFile(toCsv(selectedItems), `${selectedCount}_items.csv`);
  };

  const countLabel =
    selectedCount === 1 ? '1 item selected' : `${selectedCount} items selected`;

  return (
    <footer className="selected-items-flyout" aria-label="Selected items">
      <p className="selected-items-flyout__count">{countLabel}</p>
      <div className="selected-items-flyout__actions">
        <button
          type="button"
          className="selected-items-flyout__button selected-items-flyout__button--secondary"
          onClick={clearSelected}
        >
          Unselect all
        </button>
        <button
          type="button"
          className="selected-items-flyout__button selected-items-flyout__button--primary"
          onClick={handleDownload}
        >
          Download
        </button>
      </div>
    </footer>
  );
}

export default SelectedItemsFlyout;
