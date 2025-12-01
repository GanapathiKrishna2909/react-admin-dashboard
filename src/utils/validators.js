// ─── Primitives ───────────────────────────────────────────────────────────────

export const isNonEmpty = (v) => v !== null && v !== undefined && String(v).trim() !== '';

export const isEmail = (v) =>
  /^[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}$/i.test(String(v ?? ''));

export const isUrl = (v) => {
  try { new URL(v); return true; }
  catch { return false; }
};

export const isPhone = (v) =>
  /^\+?[\d\s\-().]{7,20}$/.test(String(v ?? ''));

export const isNumeric = (v) => !isNaN(parseFloat(v)) && isFinite(v);

export const isPositiveNumber = (v) => isNumeric(v) && Number(v) > 0;

export const isInteger = (v) => Number.isInteger(Number(v));

// ─── Length validators ────────────────────────────────────────────────────────

export const minLength = (min) => (v) =>
  String(v ?? '').trim().length >= min || `Minimum ${min} characters`;

export const maxLength = (max) => (v) =>
  String(v ?? '').trim().length <= max || `Maximum ${max} characters`;

export const exactLength = (len) => (v) =>
  String(v ?? '').trim().length === len || `Must be exactly ${len} characters`;

// ─── Range validators ─────────────────────────────────────────────────────────

export const min = (minimum) => (v) =>
  Number(v) >= minimum || `Must be at least ${minimum}`;

export const max = (maximum) => (v) =>
  Number(v) <= maximum || `Must be at most ${maximum}`;

export const between = (lo, hi) => (v) =>
  (Number(v) >= lo && Number(v) <= hi) || `Must be between ${lo} and ${hi}`;

// ─── Password ─────────────────────────────────────────────────────────────────

export function validatePassword(password) {
  const errors = [];
  if (!password || password.length < 8)            errors.push('At least 8 characters');
  if (!/[A-Z]/.test(password))                     errors.push('At least one uppercase letter');
  if (!/[a-z]/.test(password))                     errors.push('At least one lowercase letter');
  if (!/[0-9]/.test(password))                     errors.push('At least one number');
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) errors.push('At least one special character');
  return { valid: errors.length === 0, errors };
}

export const passwordStrength = (password) => {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8)   score++;
  if (password.length >= 12)  score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score; // 0–5
};

// ─── React Hook Form rules ────────────────────────────────────────────────────

export const RULES = {
  required: { required: 'This field is required' },

  email: {
    required: 'Email is required',
    validate: (v) => isEmail(v) || 'Enter a valid email address',
  },

  password: {
    required: 'Password is required',
    minLength: { value: 8, message: 'Password must be at least 8 characters' },
  },

  name: {
    required: 'Name is required',
    minLength: { value: 2, message: 'Name must be at least 2 characters' },
    maxLength: { value: 60, message: 'Name must be at most 60 characters' },
  },

  phone: {
    validate: (v) => !v || isPhone(v) || 'Enter a valid phone number',
  },

  positiveNumber: {
    required: 'This field is required',
    validate: (v) => isPositiveNumber(v) || 'Must be a positive number',
  },

  url: {
    validate: (v) => !v || isUrl(v) || 'Enter a valid URL',
  },
};

// ─── Form-level validation ────────────────────────────────────────────────────

/**
 * Run an array of validators against a value.
 * Returns the first error message, or null if all pass.
 */
export function runValidators(value, validators = []) {
  for (const validator of validators) {
    const result = validator(value);
    if (result !== true && result) return result;
  }
  return null;
}

/**
 * Validate an entire form schema object.
 * Returns an object of { fieldName: errorMessage } for failing fields.
 */
export function validateForm(values, schema) {
  const errors = {};
  for (const [field, validators] of Object.entries(schema)) {
    const error = runValidators(values[field], Array.isArray(validators) ? validators : [validators]);
    if (error) errors[field] = error;
  }
  return errors;
}

// Updated: 2023-10-28

// Updated: 2024-04-04

// Updated: 2024-05-29

// Updated: 2024-06-11

// Updated: 2024-06-14

// Updated: 2024-09-11

// Updated: 2024-09-26

// Updated: 2024-11-05

// Updated: 2024-12-13

// Updated: 2025-04-09

// Updated: 2025-05-28

// Updated: 2025-10-02

// Updated: 2025-11-07

// Updated: 2025-11-11

// Updated: 2025-12-01
