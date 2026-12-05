// src/utils/security.js
import DOMPurify from 'dompurify';

/**
 * Sanitizes HTML strings before rendering via dangerouslySetInnerHTML.
 */
export function sanitizeHtml(dirtyHtml) {
  if (!dirtyHtml) return '';
  return DOMPurify.sanitize(dirtyHtml, {
    USE_PROFILES: { html: true },
  });
}

/**
 * Strips angle brackets from user-supplied text inputs to mitigate XSS.
 */
export function sanitizeInput(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim();
}

/**
 * Generates or retrieves a per-session CSRF token stored in sessionStorage.
 */
export function getCsrfToken() {
  let token = sessionStorage.getItem('csrfToken');
  if (!token) {
    const array = new Uint8Array(24);
    window.crypto.getRandomValues(array);
    token = Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('');
    sessionStorage.setItem('csrfToken', token);
  }
  return token;
}

/**
 * Verifies that the submitted form CSRF token matches the active session token.
 */
export function validateCsrfToken(submittedToken) {
  const storedToken = sessionStorage.getItem('csrfToken');
  return Boolean(storedToken && submittedToken && storedToken === submittedToken);
}