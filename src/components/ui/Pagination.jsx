// src/components/ui/Pagination.jsx
import React from "react";

const Pagination = ({
  totalRows = 0,
  rowsPerPage = 10,
  currentPage = 1,
  totalPages = 1,
  onRowsPerPageChange,
  onFirst,
  onPrev,
  onNext,
  onLast,
}) => {
  return (
    <div className="table-footer">
      {/* Row count */}
      <span>{totalRows} rows</span>

      {/* Rows per page */}
      <div className="rows-per-page">
        <span>Rows per page</span>
        <select
          value={rowsPerPage}
          onChange={(e) => onRowsPerPageChange?.(Number(e.target.value))}
          aria-label="Rows per page"
        >
          {[5, 10, 20, 50].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>

      {/* Page controls */}
      <div className="pagination-controls">
        <button
          className="pagination-btn"
          onClick={onFirst}
          disabled={currentPage === 1}
          aria-label="First page"
        >
          <i className="bi bi-chevron-double-left" />
        </button>
        <button
          className="pagination-btn"
          onClick={onPrev}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          <i className="bi bi-chevron-left" />
        </button>

        <span className="page-info">
          page {currentPage} of {totalPages}
        </span>

        <button
          className="pagination-btn"
          onClick={onNext}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          <i className="bi bi-chevron-right" />
        </button>
        <button
          className="pagination-btn"
          onClick={onLast}
          disabled={currentPage === totalPages}
          aria-label="Last page"
        >
          <i className="bi bi-chevron-double-right" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
