import { format, formatDistance, formatRelative, parseISO, isValid } from 'date-fns';

// ─── Currency ─────────────────────────────────────────────────────────────────

/**
 * Format a number as USD currency.
 * @param {number} value
 * @param {Object} opts
 * @returns {string}  e.g. "$1,234.56"
 */
export function formatCurrency(value, { currency = 'USD', locale = 'en-US', decimals = 2 } = {}) {
  if (value == null || isNaN(value)) return '—';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Compact currency: $1.2M, $34.5K, etc.
 */
export function formatCurrencyCompact(value, currency = 'USD') {
  if (value == null || isNaN(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

// ─── Numbers ──────────────────────────────────────────────────────────────────

/**
 * Format a plain number with locale separators.
 */
export function formatNumber(value, { decimals = 0, locale = 'en-US' } = {}) {
  if (value == null || isNaN(value)) return '—';
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Compact number: 1.2M, 34.5K, etc.
 */
export function formatNumberCompact(value) {
  if (value == null || isNaN(value)) return '—';
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value);
}

/**
 * Format as percentage.
 * @param {number} value — e.g. 0.123 or 12.3 (detectPct handles both)
 */
export function formatPercent(value, { decimals = 1, isRatio = false } = {}) {
  if (value == null || isNaN(value)) return '—';
  const pct = isRatio ? value * 100 : value;
  return `${pct >= 0 ? '' : ''}${pct.toFixed(decimals)}%`;
}

/**
 * Format bytes to human-readable size.
 */
export function formatBytes(bytes, decimals = 1) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
}

// ─── Dates ────────────────────────────────────────────────────────────────────

function parseDate(d) {
  if (d instanceof Date) return d;
  if (typeof d === 'string') return parseISO(d);
  if (typeof d === 'number') return new Date(d);
  return null;
}

/**
 * Format a date for display.
 * @param {Date|string|number} d
 * @param {string} fmt — date-fns format string
 */
export function formatDate(d, fmt = 'MMM d, yyyy') {
  const parsed = parseDate(d);
  if (!parsed || !isValid(parsed)) return '—';
  return format(parsed, fmt);
}

/**
 * Format date + time.
 */
export function formatDateTime(d, fmt = 'MMM d, yyyy h:mm a') {
  return formatDate(d, fmt);
}

/**
 * Relative time: "3 minutes ago", "in 2 days", etc.
 */
export function formatRelativeTime(d) {
  const parsed = parseDate(d);
  if (!parsed || !isValid(parsed)) return '—';
  return formatDistance(parsed, new Date(), { addSuffix: true });
}

/**
 * Duration in ms → human-readable: "2h 34m 12s"
 */
export function formatDuration(ms) {
  if (!ms || ms < 0) return '0s';
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const parts = [];
  if (h)   parts.push(`${h}h`);
  if (m)   parts.push(`${m}m`);
  if (sec) parts.push(`${sec}s`);
  return parts.join(' ') || '< 1s';
}

// ─── Text ─────────────────────────────────────────────────────────────────────

/**
 * Truncate string with ellipsis.
 */
export function truncate(str, maxLen = 50) {
  if (!str) return '';
  return str.length <= maxLen ? str : `${str.slice(0, maxLen - 1)}…`;
}

/**
 * Capitalize first letter of each word.
 */
export function toTitleCase(str) {
  if (!str) return '';
  return str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Slugify a string for URLs.
 */
export function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Format order/product ID for display: ORD-00001234 → #1234
 */
export function formatOrderId(id) {
  return `#${String(id).padStart(4, '0')}`;
}

/**
 * Mask sensitive data: "john.doe@email.com" → "j***@email.com"
 */
export function maskEmail(email) {
  if (!email?.includes('@')) return email ?? '—';
  const [local, domain] = email.split('@');
  return `${local[0]}***@${domain}`;
}

// Updated: 2023-09-19

// Updated: 2023-09-26

// Updated: 2023-12-25

// Updated: 2024-03-09

// Updated: 2024-05-10

// Updated: 2024-05-20

// Updated: 2024-05-28

// Updated: 2024-06-29

// Updated: 2024-07-12

// Updated: 2024-07-12

// Updated: 2024-08-01

// Updated: 2024-08-14

// Updated: 2024-11-04

// Updated: 2024-12-23

// Updated: 2024-12-30

// Updated: 2025-02-24

// Updated: 2025-03-04

// Updated: 2025-04-10

// Updated: 2025-07-17

// Updated: 2025-08-05

// Updated: 2025-09-16

// Updated: 2025-10-16

// Updated: 2025-10-30

// Updated: 2025-12-12

// Updated: 2026-01-22

// Updated: 2026-02-16
