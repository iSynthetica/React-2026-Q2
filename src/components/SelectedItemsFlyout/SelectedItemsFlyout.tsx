import {
  useSelectedCount,
  useSelectionStore,
} from '../../store/selectionStore';
import './SelectedItemsFlyout.css';

function SelectedItemsFlyout() {
  const selectedCount = useSelectedCount();
  const clearSelected = useSelectionStore((state) => state.clearSelected);

  if (selectedCount === 0) {
    return null;
  }

  const handleDownload = (): void => {
    // M4: wire CSV download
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
