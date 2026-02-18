import React from 'react';
import { clsx } from 'clsx';

/**
 * Base card container. Accepts `padding` prop for different densities.
 */
export function Card({ children, className, padding = 'md', onClick, ...props }) {
  const paddingMap = { none: '', sm: 'p-4', md: 'p-5', lg: 'p-6' };
  return (
    <div
      className={clsx(
        'card',
        paddingMap[padding],
        onClick && 'cursor-pointer hover:shadow-card-hover transition-shadow',
        className,
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * KPI metric card — displays a stat with label, optional icon, and trend.
 */
export function MetricCard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  iconColor = 'primary',
  loading = false,
  className,
}) {
  const isPositive = parseFloat(change) >= 0;

  const iconColorMap = {
    primary: 'bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400',
    success: 'bg-success-50 text-success-600 dark:bg-success-900/20 dark:text-success-400',
    warning: 'bg-warning-50 text-warning-600 dark:bg-warning-900/20 dark:text-warning-400',
    danger:  'bg-danger-50  text-danger-600  dark:bg-danger-900/20  dark:text-danger-400',
  };

  if (loading) {
    return (
      <div className={clsx('card p-5', className)}>
        <div className="animate-pulse space-y-3">
          <div className="flex justify-between">
            <div className="h-3 w-24 bg-surface-200 dark:bg-surface-700 rounded" />
            <div className="h-8 w-8 bg-surface-200 dark:bg-surface-700 rounded-lg" />
          </div>
          <div className="h-7 w-32 bg-surface-200 dark:bg-surface-700 rounded" />
          <div className="h-3 w-20 bg-surface-200 dark:bg-surface-700 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className={clsx('card p-5 hover:shadow-card-hover transition-shadow', className)}>
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wide">
          {title}
        </p>
        {Icon && (
          <div className={clsx('flex h-9 w-9 items-center justify-center rounded-lg', iconColorMap[iconColor])}>
            <Icon size={18} />
          </div>
        )}
      </div>
      <p className="mt-2 text-2xl font-bold text-surface-900 dark:text-surface-50 tracking-tight">
        {value}
      </p>
      {change !== undefined && (
        <div className="mt-1 flex items-center gap-1.5">
          <span className={clsx(
            'text-xs font-semibold',
            isPositive ? 'text-success-600 dark:text-success-400' : 'text-danger-600 dark:text-danger-400',
          )}>
            {isPositive ? '+' : ''}{change}%
          </span>
          {changeLabel && (
            <span className="text-xs text-surface-400">{changeLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Section header card — used as a visual separator within pages.
 */
export function SectionHeader({ title, description, actions, className }) {
  return (
    <div className={clsx('flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6', className)}>
      <div>
        <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50">{title}</h2>
        {description && (
          <p className="mt-0.5 text-sm text-surface-500">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>}
    </div>
  );
}

export default Card;

// Updated: 2023-12-04

// Updated: 2024-02-14

// Updated: 2024-03-26

// Updated: 2024-06-07

// Updated: 2024-07-08

// Updated: 2024-10-25

// Updated: 2025-01-20

// Updated: 2025-02-11

// Updated: 2025-05-28

// Updated: 2025-09-17

// Updated: 2025-09-29

// Updated: 2025-10-28

// Updated: 2025-12-02

// Updated: 2026-01-19

// Updated: 2026-01-19

// Updated: 2026-02-09

// Updated: 2026-02-17

// Updated: 2026-02-18
