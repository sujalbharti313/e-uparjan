// ============================================================
// e-Uparjan Sprint 1 — Utility Helpers
// ============================================================

/**
 * Generate a unique Government-style registration ID.
 * Format: EU-YYYY-XXXXXXXX
 */
export const generateRegistrationId = (): string => {
  const year = new Date().getFullYear();
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `EU-${year}-${random}`;
};

/**
 * Format a date string (YYYY-MM-DD) to Indian locale display format.
 */
export const formatDisplayDate = (dateStr: string): string => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', {
    day:   '2-digit',
    month: 'long',
    year:  'numeric',
  });
};

/**
 * Format current datetime for submission record.
 */
export const formatSubmissionDate = (): string => {
  return new Date().toLocaleString('en-IN', {
    day:    '2-digit',
    month:  'long',
    year:   'numeric',
    hour:   '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
};

/**
 * Mask Aadhaar number for display (show last 4 digits only).
 * e.g., XXXX-XXXX-1234
 */
export const maskAadhaar = (aadhaar: string): string => {
  if (!aadhaar || aadhaar.length !== 12) return aadhaar;
  return `XXXX-XXXX-${aadhaar.slice(-4)}`;
};

/**
 * Capitalize first letter of each word.
 */
export const toTitleCase = (str: string): string => {
  return str
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Combine class names conditionally (lightweight alternative to clsx).
 */
export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};
