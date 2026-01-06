import React from 'react';
import { clsx } from 'clsx';

const SIZE_MAP = {
  xs:  'h-3   w-3   border',
  sm:  'h-4   w-4   border-2',
  md:  'h-6   w-6   border-2',
  lg:  'h-10  w-10  border-[3px]',
  xl:  'h-16  w-16  border-4',
};

/**
 * Spinning ring loader. Accessible, supports dark mode, and all sizes.
 * Pass `className` to control color (default: text-primary-600).
 */
export default function LoadingSpinner({ size = 'md', className, label = 'Loading…' }) {
  return (
    <span role="status" aria-label={label} className="inline-flex items-center justify-center">
      <span
        className={clsx(
          'animate-spin rounded-full border-current border-t-transparent',
          SIZE_MAP[size],
          className ?? 'text-primary-600',
        )}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/**
 * Full-page or full-container loading overlay.
 */
export function FullPageLoader({ message = 'Loading…' }) {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center gap-3">
      <LoadingSpinner size="lg" />
      {message && <p className="text-sm text-surface-500">{message}</p>}
    </div>
  );
}

/**
 * Skeleton line for loading states.
 */
export function SkeletonLine({ className }) {
  return (
    <div className={clsx('animate-pulse rounded bg-surface-200 dark:bg-surface-700', className)} />
  );
}

/**
 * Skeleton card for table rows.
 */
export function SkeletonRow({ cols = 5 }) {
  return (
    <tr className="border-t border-surface-100 dark:border-surface-700">
      {Array.from({ length: cols }, (_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-3 animate-pulse rounded bg-surface-200 dark:bg-surface-700" style={{ width: `${60 + (i * 11) % 35}%` }} />
        </td>
      ))}
    </tr>
  );
}

// Updated: 2023-12-21

// Updated: 2024-01-01

// Updated: 2024-01-25

// Updated: 2024-02-13

// Updated: 2024-02-24

// Updated: 2024-07-31

// Updated: 2024-08-29

// Updated: 2024-09-03

// Updated: 2024-10-11

// Updated: 2025-04-22

// Updated: 2025-04-25

// Updated: 2025-05-12

// Updated: 2025-11-17

// Updated: 2025-12-02

// Updated: 2025-12-11

// Updated: 2026-01-06
