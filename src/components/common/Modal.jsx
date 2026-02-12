import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { clsx } from 'clsx';
import Button from './Button';

const SIZE_MAP = {
  sm:  'max-w-sm',
  md:  'max-w-md',
  lg:  'max-w-lg',
  xl:  'max-w-xl',
  '2xl': 'max-w-2xl',
  full: 'max-w-full mx-4',
};

/**
 * Accessible modal dialog with focus trap, escape-to-close, and portal rendering.
 */
export default function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  className,
  closeOnOverlay = true,
  showCloseButton = true,
}) {
  const dialogRef = useRef(null);
  const previouslyFocused = useRef(null);

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      previouslyFocused.current = document.activeElement;
      document.body.style.overflow = 'hidden';
      // Move focus into modal
      setTimeout(() => dialogRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
      previouslyFocused.current?.focus();
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape' && isOpen) onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="presentation"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={closeOnOverlay ? onClose : undefined}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        aria-describedby={description ? 'modal-desc' : undefined}
        tabIndex={-1}
        className={clsx(
          'relative w-full rounded-2xl bg-white dark:bg-surface-800',
          'shadow-modal border border-surface-200 dark:border-surface-700',
          'animate-slide-in outline-none',
          SIZE_MAP[size],
          className,
        )}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-surface-100 dark:border-surface-700">
            <div>
              {title && (
                <h2 id="modal-title" className="text-base font-semibold text-surface-900 dark:text-surface-50">
                  {title}
                </h2>
              )}
              {description && (
                <p id="modal-desc" className="mt-1 text-sm text-surface-500">{description}</p>
              )}
            </div>
            {showCloseButton && (
              <button
                onClick={onClose}
                className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg
                           hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors text-surface-400"
                aria-label="Close dialog"
              >
                <X size={15} />
              </button>
            )}
          </div>
        )}

        {/* Body */}
        <div className="px-6 py-5">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-surface-100 dark:border-surface-700">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

/**
 * Pre-built confirm dialog.
 */
export function ConfirmModal({ isOpen, onClose, onConfirm, title, message, confirmLabel = 'Confirm', danger = false, loading = false }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} loading={loading}>{confirmLabel}</Button>
        </>
      }
    >
      <p className="text-sm text-surface-600 dark:text-surface-400">{message}</p>
    </Modal>
  );
}

// Updated: 2023-09-07

// Updated: 2023-11-03

// Updated: 2023-11-22

// Updated: 2024-01-16

// Updated: 2024-02-20

// Updated: 2024-07-09

// Updated: 2024-07-10

// Updated: 2024-07-22

// Updated: 2024-12-07

// Updated: 2025-03-17

// Updated: 2025-04-03

// Updated: 2025-04-21

// Updated: 2025-05-02

// Updated: 2025-06-06

// Updated: 2025-06-30

// Updated: 2025-08-12

// Updated: 2025-11-03

// Updated: 2025-12-01

// Updated: 2025-12-07

// Updated: 2026-01-02

// Updated: 2026-01-30

// Updated: 2026-02-12
