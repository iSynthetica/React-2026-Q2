import './Pagination.css';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const goTo = (page: number): void => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
  };

  return (
    <nav className="pagination" aria-label="Results pagination">
      <button
        type="button"
        className="pagination__btn"
        disabled={currentPage <= 1}
        onClick={() => goTo(currentPage - 1)}
        aria-label="Previous page"
      >
        Prev
      </button>

      <span className="pagination__status" aria-current="page">
        Page {currentPage} of {totalPages}
      </span>

      <button
        type="button"
        className="pagination__btn"
        disabled={currentPage >= totalPages}
        onClick={() => goTo(currentPage + 1)}
        aria-label="Next page"
      >
        Next
      </button>
    </nav>
  );
}

export default Pagination;
