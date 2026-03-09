import React, { useRef } from 'react';
import { Search, X } from 'lucide-react';
import { clsx } from 'clsx';

/**
 * Search input with clear button and keyboard shortcut hint.
 */
export default function SearchBar({
  value,
  onChange,
  onClear,
  placeholder = 'Search…',
  size = 'md',
  className,
  shortcut,
  autoFocus = false,
}) {
  const inputRef = useRef(null);

  const sizeMap = {
    sm: { wrapper: 'h-8',  input: 'text-xs pl-8  pr-8',  icon: 14 },
    md: { wrapper: 'h-9',  input: 'text-sm pl-9  pr-9',  icon: 15 },
    lg: { wrapper: 'h-11', input: 'text-base pl-10 pr-10', icon: 16 },
  };
  const s = sizeMap[size];

  const handleClear = () => {
    onChange({ target: { value: '' } });
    onClear?.();
    inputRef.current?.focus();
  };

  return (
    <div className={clsx('relative flex items-center', s.wrapper, className)}>
      <Search
        size={s.icon}
        className="absolute left-2.5 text-surface-400 pointer-events-none flex-shrink-0"
      />
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className={clsx(
          'h-full w-full rounded-lg border border-surface-300 bg-white',
          'text-surface-800 placeholder:text-surface-400',
          'focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500',
          'dark:border-surface-600 dark:bg-surface-800 dark:text-surface-100',
          'dark:placeholder:text-surface-500 dark:focus:border-primary-400',
          'transition-colors',
          s.input,
        )}
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-2.5 flex items-center justify-center
                     text-surface-400 hover:text-surface-600 dark:hover:text-surface-300 transition-colors"
          aria-label="Clear search"
        >
          <X size={s.icon - 1} />
        </button>
      )}
      {shortcut && !value && (
        <kbd className="absolute right-2.5 hidden sm:inline-flex items-center gap-0.5
                        rounded border border-surface-200 dark:border-surface-700
                        bg-surface-50 dark:bg-surface-800 px-1.5 py-0.5
                        text-2xs font-medium text-surface-400 pointer-events-none">
          {shortcut}
        </kbd>
      )}
    </div>
  );
}

/**
 * Filter chip — used alongside SearchBar for active filter display.
 */
export function FilterChip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary-50 dark:bg-primary-900/30
                     border border-primary-200 dark:border-primary-700 px-2.5 py-0.5 text-xs font-medium
                     text-primary-700 dark:text-primary-300">
      {label}
      <button onClick={onRemove} className="ml-0.5 hover:text-primary-900 dark:hover:text-primary-100" aria-label={`Remove filter: ${label}`}>
        <X size={11} />
      </button>
    </span>
  );
}

// Updated: 2024-01-16

// Updated: 2024-02-09

// Updated: 2024-02-29

// Updated: 2024-04-01

// Updated: 2024-04-24

// Updated: 2024-05-13

// Updated: 2024-05-24

// Updated: 2024-06-05

// Updated: 2024-07-07

// Updated: 2024-07-31

// Updated: 2024-10-14

// Updated: 2024-10-26

// Updated: 2025-07-28

// Updated: 2025-09-22

// Updated: 2025-10-21

// Updated: 2025-11-08

// Updated: 2025-11-13

// Updated: 2026-01-26

// Updated: 2026-02-23

// Updated: 2026-03-09
