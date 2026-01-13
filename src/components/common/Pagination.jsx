import React from 'react';
import { clsx } from 'clsx';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

/**
 * Full-featured pagination bar.
 * page / totalPages are 1-based.
 */
export default function Pagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  className,
}) {
  if (totalPages <= 0) return null;

  const startItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem   = Math.min(page * pageSize, totalItems);

  // Build page number window
  const getPageNumbers = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages = [1];
    if (page > 3) pages.push('…');
    const start = Math.max(2, page - 1);
    const end   = Math.min(totalPages - 1, page + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (page < totalPages - 2) pages.push('…');
    pages.push(totalPages);
    return pages;
  };

  const pageNumbers = getPageNumbers();

  const NavBtn = ({ onClick, disabled, children, 'aria-label': label }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-lg border border-surface-200
                 dark:border-surface-700 text-surface-500 hover:bg-surface-50 dark:hover:bg-surface-800
                 disabled:opacity-40 disabled:pointer-events-none transition-colors text-sm"
    >
      {children}
    </button>
  );

  return (
    <div className={clsx('flex flex-col sm:flex-row items-center justify-between gap-3 pt-4', className)}>
      {/* Items info + page size selector */}
      <div className="flex items-center gap-3 text-sm text-surface-500">
        <span>
          {totalItems === 0 ? 'No results' : `${startItem}–${endItem} of ${totalItems.toLocaleString()}`}
        </span>
        {onPageSizeChange && (
          <div className="flex items-center gap-1.5">
            <span className="text-xs">Rows:</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="h-7 rounded-md border border-surface-200 dark:border-surface-700
                         bg-white dark:bg-surface-800 text-xs px-1.5 text-surface-700
                         dark:text-surface-300 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              {PAGE_SIZE_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Page navigation */}
      <div className="flex items-center gap-1">
        <NavBtn onClick={() => onPageChange(1)} disabled={page === 1} aria-label="First page">
          <ChevronsLeft size={14} />
        </NavBtn>
        <NavBtn onClick={() => onPageChange(page - 1)} disabled={page === 1} aria-label="Previous page">
          <ChevronLeft size={14} />
        </NavBtn>

        {pageNumbers.map((p, idx) =>
          p === '…' ? (
            <span key={`ellipsis-${idx}`} className="flex h-8 w-8 items-center justify-center text-surface-400 text-sm">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              aria-label={`Page ${p}`}
              aria-current={p === page ? 'page' : undefined}
              className={clsx(
                'flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium transition-colors',
                p === page
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'border border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-400 hover:bg-surface-50 dark:hover:bg-surface-800',
              )}
            >
              {p}
            </button>
          ),
        )}

        <NavBtn onClick={() => onPageChange(page + 1)} disabled={page === totalPages} aria-label="Next page">
          <ChevronRight size={14} />
        </NavBtn>
        <NavBtn onClick={() => onPageChange(totalPages)} disabled={page === totalPages} aria-label="Last page">
          <ChevronsRight size={14} />
        </NavBtn>
      </div>
    </div>
  );
}

// Updated: 2023-10-20

// Updated: 2023-11-09

// Updated: 2023-12-25

// Updated: 2024-02-05

// Updated: 2024-05-15

// Updated: 2024-09-05

// Updated: 2024-10-07

// Updated: 2025-01-05

// Updated: 2025-03-02

// Updated: 2025-04-24

// Updated: 2025-05-01

// Updated: 2025-05-24

// Updated: 2025-06-01

// Updated: 2025-06-17

// Updated: 2025-06-26

// Updated: 2025-08-25

// Updated: 2025-08-29

// Updated: 2025-09-10

// Updated: 2026-01-13
