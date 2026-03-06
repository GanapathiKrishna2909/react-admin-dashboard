// ─── App ────────────────────────────────────────────────────────────────────
export const APP_NAME    = 'AdminDash';
export const APP_VERSION = '2.4.1';

// ─── Auth ───────────────────────────────────────────────────────────────────
export const AUTH_TOKEN_KEY   = 'auth_token';
export const REFRESH_TOKEN_KEY = 'refresh_token';
export const TOKEN_EXPIRY_KEY  = 'token_expiry';
export const SESSION_USER_KEY  = 'session_user';

// ─── API ────────────────────────────────────────────────────────────────────
export const API_BASE_URL   = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api/v1';
export const REQUEST_TIMEOUT = 15_000; // ms

// ─── Pagination ─────────────────────────────────────────────────────────────
export const DEFAULT_PAGE_SIZE  = 20;
export const PAGE_SIZE_OPTIONS  = [10, 20, 50, 100];

// ─── Order statuses ─────────────────────────────────────────────────────────
export const ORDER_STATUS = Object.freeze({
  PENDING:    'pending',
  PROCESSING: 'processing',
  SHIPPED:    'shipped',
  DELIVERED:  'delivered',
  CANCELLED:  'cancelled',
  REFUNDED:   'refunded',
});

export const ORDER_STATUS_LABELS = {
  [ORDER_STATUS.PENDING]:    'Pending',
  [ORDER_STATUS.PROCESSING]: 'Processing',
  [ORDER_STATUS.SHIPPED]:    'Shipped',
  [ORDER_STATUS.DELIVERED]:  'Delivered',
  [ORDER_STATUS.CANCELLED]:  'Cancelled',
  [ORDER_STATUS.REFUNDED]:   'Refunded',
};

export const ORDER_STATUS_BADGE = {
  [ORDER_STATUS.PENDING]:    'badge-warning',
  [ORDER_STATUS.PROCESSING]: 'badge-primary',
  [ORDER_STATUS.SHIPPED]:    'badge-primary',
  [ORDER_STATUS.DELIVERED]:  'badge-success',
  [ORDER_STATUS.CANCELLED]:  'badge-danger',
  [ORDER_STATUS.REFUNDED]:   'badge-neutral',
};

// ─── User roles ─────────────────────────────────────────────────────────────
export const USER_ROLE = Object.freeze({
  ADMIN:    'admin',
  MANAGER:  'manager',
  ANALYST:  'analyst',
  SUPPORT:  'support',
  VIEWER:   'viewer',
});

export const USER_ROLE_LABELS = {
  [USER_ROLE.ADMIN]:   'Administrator',
  [USER_ROLE.MANAGER]: 'Manager',
  [USER_ROLE.ANALYST]: 'Analyst',
  [USER_ROLE.SUPPORT]: 'Support',
  [USER_ROLE.VIEWER]:  'Viewer',
};

// ─── Product categories ──────────────────────────────────────────────────────
export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Clothing',
  'Home & Garden',
  'Sports & Outdoors',
  'Books',
  'Toys & Games',
  'Health & Beauty',
  'Food & Grocery',
];

// ─── Date ranges ─────────────────────────────────────────────────────────────
export const DATE_RANGE = Object.freeze({
  TODAY:        'today',
  YESTERDAY:    'yesterday',
  LAST_7_DAYS:  'last_7_days',
  LAST_30_DAYS: 'last_30_days',
  THIS_MONTH:   'this_month',
  LAST_MONTH:   'last_month',
  THIS_YEAR:    'this_year',
  CUSTOM:       'custom',
});

export const DATE_RANGE_LABELS = {
  [DATE_RANGE.TODAY]:        'Today',
  [DATE_RANGE.YESTERDAY]:    'Yesterday',
  [DATE_RANGE.LAST_7_DAYS]:  'Last 7 days',
  [DATE_RANGE.LAST_30_DAYS]: 'Last 30 days',
  [DATE_RANGE.THIS_MONTH]:   'This month',
  [DATE_RANGE.LAST_MONTH]:   'Last month',
  [DATE_RANGE.THIS_YEAR]:    'This year',
  [DATE_RANGE.CUSTOM]:       'Custom range',
};

// ─── HTTP methods ─────────────────────────────────────────────────────────────
export const HTTP = Object.freeze({ GET: 'get', POST: 'post', PUT: 'put', PATCH: 'patch', DELETE: 'delete' });

// ─── Toast durations ──────────────────────────────────────────────────────────
export const TOAST_DURATION = { SHORT: 2500, MEDIUM: 4000, LONG: 6000 };

// Updated: 2024-01-09

// Updated: 2024-06-18

// Updated: 2024-07-10

// Updated: 2024-12-12

// Updated: 2025-01-27

// Updated: 2025-03-03

// Updated: 2025-04-28

// Updated: 2025-08-08

// Updated: 2025-08-18

// Updated: 2025-10-07

// Updated: 2026-03-06
