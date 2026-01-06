import React from 'react';
import { clsx } from 'clsx';
import LoadingSpinner from './LoadingSpinner';

const SIZE_MAP = {
  sm:  'btn-sm',
  md:  'btn-md',
  lg:  'btn-lg',
};

const VARIANT_MAP = {
  primary:   'btn-primary',
  secondary: 'btn-secondary',
  danger:    'btn-danger',
  ghost:     'btn-ghost',
  link:      'text-primary-600 hover:text-primary-700 hover:underline font-medium text-sm',
};

/**
 * Polymorphic Button component. Renders as <button> by default, or any element via `as` prop.
 * Supports loading state, left/right icons, full-width, and all size/variant combinations.
 */
const Button = React.forwardRef(function Button(
  {
    children,
    className,
    variant    = 'primary',
    size       = 'md',
    loading    = false,
    disabled   = false,
    fullWidth  = false,
    leftIcon,
    rightIcon,
    as: Tag    = 'button',
    type       = Tag === 'button' ? 'button' : undefined,
    ...props
  },
  ref,
) {
  const LeftIcon  = leftIcon;
  const RightIcon = rightIcon;
  const isDisabled = disabled || loading;

  return (
    <Tag
      ref={ref}
      type={type}
      disabled={Tag === 'button' ? isDisabled : undefined}
      aria-disabled={isDisabled}
      className={clsx(
        SIZE_MAP[size],
        VARIANT_MAP[variant],
        fullWidth && 'w-full',
        isDisabled && 'opacity-50 pointer-events-none',
        className,
      )}
      {...props}
    >
      {loading ? (
        <LoadingSpinner size="sm" className="text-current" />
      ) : (
        LeftIcon && <LeftIcon size={size === 'sm' ? 13 : size === 'lg' ? 18 : 15} className="flex-shrink-0" />
      )}
      {children && <span>{children}</span>}
      {!loading && RightIcon && (
        <RightIcon size={size === 'sm' ? 13 : size === 'lg' ? 18 : 15} className="flex-shrink-0" />
      )}
    </Tag>
  );
});

/**
 * Icon-only button. Square, equal padding on all sides.
 */
export const IconButton = React.forwardRef(function IconButton(
  { icon: Icon, size = 'md', variant = 'ghost', className, 'aria-label': ariaLabel, ...props },
  ref,
) {
  const sizeMap = { sm: 'h-7 w-7', md: 'h-8 w-8', lg: 'h-10 w-10' };
  const iconSz  = { sm: 14, md: 16, lg: 18 };

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      className={clsx(
        'btn inline-flex items-center justify-center rounded-lg transition-colors',
        VARIANT_MAP[variant],
        sizeMap[size],
        className,
      )}
      {...props}
    >
      <Icon size={iconSz[size]} />
    </button>
  );
});

/**
 * Segmented button group (radio-style).
 */
export function ButtonGroup({ options, value, onChange, size = 'sm' }) {
  return (
    <div className="flex rounded-lg border border-surface-200 dark:border-surface-700 overflow-hidden">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={clsx(
            'px-3 py-1 text-xs font-medium transition-colors capitalize',
            value === opt.value
              ? 'bg-primary-600 text-white'
              : 'text-surface-500 hover:bg-surface-50 dark:hover:bg-surface-800',
          )}
        >
          {opt.label ?? opt.value}
        </button>
      ))}
    </div>
  );
}

export default Button;

// Updated: 2023-09-28

// Updated: 2023-10-06

// Updated: 2023-10-13

// Updated: 2023-10-24

// Updated: 2023-11-23

// Updated: 2024-01-09

// Updated: 2024-02-19

// Updated: 2024-06-01

// Updated: 2024-10-15

// Updated: 2024-12-16

// Updated: 2025-05-06

// Updated: 2025-05-15

// Updated: 2025-07-17

// Updated: 2025-07-25

// Updated: 2025-09-27

// Updated: 2025-10-05

// Updated: 2025-11-18

// Updated: 2026-01-01

// Updated: 2026-01-06
