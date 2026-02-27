import React from 'react';
import { clsx } from 'clsx';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { SkeletonRow } from './LoadingSpinner';

/**
 * Data table with sortable columns, selection, and loading state.
 *
 * columns: [{ key, header, render?, sortable?, width?, align? }]
 * data:    array of row objects
 */
export default function Table({
  columns,
  data,
  loading       = false,
  skeletonRows  = 5,
  sortKey,
  sortDir       = 'asc',
  onSort,
  selectedIds   = [],
  onSelectRow,
  onSelectAll,
  rowKey        = 'id',
  emptyMessage  = 'No records found.',
  className,
}) {
  const allSelected = data.length > 0 && selectedIds.length === data.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  const SortIcon = ({ colKey }) => {
    if (!onSort) return null;
    if (sortKey !== colKey) return <ChevronsUpDown size={12} className="text-surface-300" />;
    return sortDir === 'asc'
      ? <ChevronUp size={12} className="text-primary-600" />
      : <ChevronDown size={12} className="text-primary-600" />;
  };

  const handleHeaderSort = (col) => {
    if (!col.sortable || !onSort) return;
    const next = sortKey === col.key && sortDir === 'asc' ? 'desc' : 'asc';
    onSort(col.key, next);
  };

  return (
    <div className={clsx('table-container', className)}>
      <table className="table">
        <thead>
          <tr>
            {/* Checkbox column */}
            {onSelectRow && (
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(el) => el && (el.indeterminate = someSelected)}
                  onChange={(e) => onSelectAll?.(e.target.checked)}
                  className="rounded border-surface-300 text-primary-600 focus:ring-primary-500"
                  aria-label="Select all rows"
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ width: col.width }}
                className={clsx(
                  col.sortable && onSort && 'cursor-pointer select-none hover:text-surface-700',
                  col.align === 'right'  && 'text-right',
                  col.align === 'center' && 'text-center',
                )}
                onClick={() => handleHeaderSort(col)}
              >
                <div className={clsx('flex items-center gap-1', col.align === 'right' && 'justify-end')}>
                  {col.header}
                  <SortIcon colKey={col.key} />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: skeletonRows }, (_, i) => (
                <SkeletonRow key={i} cols={columns.length + (onSelectRow ? 1 : 0)} />
              ))
            : data.length === 0
            ? (
              <tr>
                <td
                  colSpan={columns.length + (onSelectRow ? 1 : 0)}
                  className="px-4 py-12 text-center text-sm text-surface-400"
                >
                  {emptyMessage}
                </td>
              </tr>
            )
            : data.map((row) => {
              const isSelected = selectedIds.includes(row[rowKey]);
              return (
                <tr key={row[rowKey]} className={clsx(isSelected && 'bg-primary-50/50 dark:bg-primary-900/10')}>
                  {onSelectRow && (
                    <td className="w-10 px-4 py-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => onSelectRow(row[rowKey], e.target.checked)}
                        className="rounded border-surface-300 text-primary-600 focus:ring-primary-500"
                        aria-label={`Select row ${row[rowKey]}`}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={clsx(
                        col.align === 'right'  && 'text-right',
                        col.align === 'center' && 'text-center',
                        col.className,
                      )}
                    >
                      {col.render ? col.render(row[col.key], row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              );
            })
          }
        </tbody>
      </table>
    </div>
  );
}

// Updated: 2023-09-11

// Updated: 2023-11-30

// Updated: 2023-12-01

// Updated: 2024-01-12

// Updated: 2024-04-29

// Updated: 2024-12-30

// Updated: 2025-01-27

// Updated: 2025-03-06

// Updated: 2025-05-08

// Updated: 2025-10-14

// Updated: 2025-11-13

// Updated: 2025-12-02

// Updated: 2025-12-15

// Updated: 2026-01-22

// Updated: 2026-02-27
