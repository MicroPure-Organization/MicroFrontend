// ============================================
// mpDom.js
// RESPONSIBILITY: Small DOM helpers shared by the MicroPure UI modules.
// Uses textContent everywhere so no data or user text can ever inject HTML.
// ============================================

export function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined && text !== null) element.textContent = text;
  return element;
}

/** Parse YYYY-MM-DD as a local date; `new Date(iso)` would treat it as UTC and shift a day. */
export function parseDay(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function formatDate(isoDate, options = { month: 'short', day: 'numeric', year: 'numeric' }) {
  return parseDay(isoDate).toLocaleDateString(undefined, options);
}

/**
 * Show a form or page status in OCS grammar: quiet progress as ocs__text, results (success or
 * error) as an ocs__callout so they stand out. data-state carries the kind for tests and styles.
 */
export function showStatus(element, message, kind) {
  element.textContent = message;
  element.className = kind === 'pending' ? 'ocs__text' : 'ocs__callout';
  element.dataset.state = kind;
}

/** Clear a status line back to empty, quiet text. */
export function clearStatus(element) {
  element.textContent = '';
  element.className = 'ocs__text';
  delete element.dataset.state;
}

/** Read a form into a plain object, dropping empty optional fields. */
export function readForm(form) {
  const data = {};
  new FormData(form).forEach((value, key) => {
    const trimmed = String(value).trim();
    if (trimmed) data[key] = trimmed;
  });
  return data;
}
