// ============================================
// eventCard.js
// RESPONSIBILITY: Draw one calendar entry as an OCS event card (elements/calendar:
// ocs__card ocs__event > ocs__event-date + ocs__event-body). Used by the home lists and the
// Calendar page. Text only through textContent, so data can never inject HTML.
// ============================================
import { createElement, parseDay } from './mpDom.js';

function dateBlock(isoDate) {
  const day = parseDay(isoDate);
  const date = createElement('div', 'ocs__event-date');
  date.append(
    createElement('span', 'ocs__event-month', day.toLocaleDateString(undefined, { month: 'short' })),
    createElement('span', 'ocs__event-day', String(day.getDate())),
    createElement('span', 'ocs__event-weekday', String(day.getFullYear())),
  );
  return date;
}

function tags(entry) {
  const row = createElement('div', 'ocs__event-tags');
  const type = createElement('span', 'ocs__status-pill', entry.type);
  type.dataset.type = entry.type;
  row.append(type);
  if (entry.amount) row.append(createElement('span', 'ocs__status-pill ocs__status-pill--good', entry.amount));
  return row;
}

/**
 * @param {object} entry a cleaned calendar entry (calendarData.js)
 * @param {{ href?: string, id?: string, compact?: boolean }} options
 *   href: the whole card links there (home lists); id: the card's anchor (Calendar page);
 *   compact: title and tags only, no details or source link.
 */
export function buildEventCard(entry, { href, id, compact = false } = {}) {
  const card = createElement(href ? 'a' : 'article', `ocs__card ocs__event${compact ? ' is-compact' : ''}`);
  card.dataset.type = entry.type;
  if (href) card.href = href;
  if (id) card.id = id;

  const body = createElement('div', 'ocs__event-body');
  body.append(createElement('span', 'ocs__event-title', entry.title), tags(entry));
  if (!compact && entry.detail) body.append(createElement('p', 'ocs__event-details', entry.detail));
  // Only absolute http(s) links from the data file become links.
  if (!compact && /^https?:\/\//.test(String(entry.href || ''))) {
    const source = createElement('a', 'ocs__btn small', 'Read more');
    source.href = entry.href;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    const actions = createElement('div', 'ocs__links ocs__event-actions');
    actions.append(source);
    body.append(actions);
  }
  card.append(dateBlock(entry.date), body);
  return card;
}
