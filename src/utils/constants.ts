// ─── Timeouts ─────────────────────────────────────────────
export const TIMEOUTS = {
  SHORT: 5000,
  DEFAULT: 30000,
  LONG: 60000,
  NAVIGATION: 60000,
  VISUAL: 10000,
} as const;

// ─── URL Paths ────────────────────────────────────────────
export const PATHS = {
  LOGIN: '/',
  DASHBOARD: '/app.html',
} as const;

// ─── Common Selectors ─────────────────────────────────────
export const SELECTORS = {
  LOADER: '.loading-spinner',
  TOAST_SUCCESS: '.toast-success',
  TOAST_ERROR: '.toast-error',
  MODAL_OVERLAY: '.modal-backdrop',
} as const;

// ─── Visual Regression ────────────────────────────────────
export const VISUAL = {
  MAX_DIFF_PIXEL_RATIO: 0.01,
  THRESHOLD: 0.2,
  ANIMATIONS: 'disabled' as const,
} as const;

// ─── Auth State Files ─────────────────────────────────────
export const AUTH_STATE_FILES = {
  ADMIN: 'auth/admin.state.json',
  USER: 'auth/user.state.json',
} as const;
