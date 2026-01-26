import { useState, useCallback, useMemo } from 'react';
import { DEFAULT_PAGE_SIZE } from '@utils/constants';

/**
 * usePagination — client-side and server-side pagination state manager.
 *
 * @param {Object} opts
 * @param {number} opts.initialPage      — starting page (1-based, default 1)
 * @param {number} opts.initialPageSize  — rows per page (default DEFAULT_PAGE_SIZE)
 * @param {number} opts.total            — total item count (for server-side pagination)
 * @returns pagination state + helpers
 */
export function usePagination({ initialPage = 1, initialPageSize = DEFAULT_PAGE_SIZE, total = 0 } = {}) {
  const [page,     setPage]     = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(total / pageSize)),
    [total, pageSize],
  );

  const goToPage = useCallback((p) => {
    setPage(Math.min(Math.max(1, p), Math.max(1, Math.ceil(total / pageSize))));
  }, [total, pageSize]);

  const goToFirst = useCallback(() => setPage(1), []);
  const goToLast  = useCallback(() => setPage(Math.max(1, Math.ceil(total / pageSize))), [total, pageSize]);
  const nextPage  = useCallback(() => goToPage(page + 1), [page, goToPage]);
  const prevPage  = useCallback(() => goToPage(page - 1), [page, goToPage]);

  const changePageSize = useCallback((size) => {
    // Preserve approximate scroll position when page size changes
    const firstItem  = (page - 1) * pageSize + 1;
    const newPage    = Math.max(1, Math.ceil(firstItem / size));
    setPageSize(size);
    setPage(newPage);
  }, [page, pageSize]);

  const reset = useCallback(() => {
    setPage(initialPage);
    setPageSize(initialPageSize);
  }, [initialPage, initialPageSize]);

  return {
    page,
    pageSize,
    totalPages,
    canGoNext: page < totalPages,
    canGoPrev: page > 1,
    goToPage,
    goToFirst,
    goToLast,
    nextPage,
    prevPage,
    changePageSize,
    reset,
    // Convenience offset/limit for server queries
    offset: (page - 1) * pageSize,
    limit:  pageSize,
  };
}

/**
 * useClientPagination — paginate an in-memory array.
 *
 * @param {any[]} data      — full dataset
 * @param {number} pageSize — rows per page
 * @returns {{ page, pageSize, totalPages, items, ...controls }}
 */
export function useClientPagination(data = [], pageSize = DEFAULT_PAGE_SIZE) {
  const [page, setPage] = useState(1);
  const total = data.length;

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage   = Math.min(page, totalPages);
  const items      = data.slice((safePage - 1) * pageSize, safePage * pageSize);

  return {
    page: safePage,
    pageSize,
    totalPages,
    total,
    items,
    goToPage: (p) => setPage(Math.min(Math.max(1, p), totalPages)),
    nextPage: () => setPage((p) => Math.min(p + 1, totalPages)),
    prevPage: () => setPage((p) => Math.max(p - 1, 1)),
    canGoNext: safePage < totalPages,
    canGoPrev: safePage > 1,
  };
}

export default usePagination;

// Updated: 2023-10-17

// Updated: 2024-02-01

// Updated: 2024-02-24

// Updated: 2024-02-29

// Updated: 2024-07-30

// Updated: 2024-08-29

// Updated: 2024-10-03

// Updated: 2024-11-11

// Updated: 2025-01-26

// Updated: 2025-02-03

// Updated: 2025-02-25

// Updated: 2025-03-27

// Updated: 2025-04-29

// Updated: 2025-05-20

// Updated: 2025-09-10

// Updated: 2025-11-12

// Updated: 2026-01-26
