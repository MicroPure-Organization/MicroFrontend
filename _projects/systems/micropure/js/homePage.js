// ============================================
// homePage.js
// RESPONSIBILITY: Fill the home hub's live lines from the calendar entries: the latest milestone
// (hero card and Calendar hub card) and the "Latest milestones" / "Coming up" event lists.
// ============================================
import { readCalendarEntries, splitEntries } from './calendarData.js';
import { buildEventCard } from './eventCard.js';
import { createElement, formatDate } from './mpDom.js';

const PREVIEW_COUNT = 3;

function renderList(listId, entries, siteRoot, emptyText) {
  const list = document.getElementById(listId);
  if (!entries.length) {
    list.replaceChildren(createElement('p', 'ocs__text', emptyText));
    return;
  }
  list.replaceChildren(...entries.slice(0, PREVIEW_COUNT).map((entry) =>
    buildEventCard(entry, { href: `${siteRoot}calendar/#mp-entry-${entry.date}`, compact: true })));
}

function renderLatest(latest, siteRoot) {
  const hubStatus = document.getElementById('mp-hub-latest');
  const numbers = document.getElementById('mp-numbers-latest');
  if (!latest) {
    hubStatus.textContent = 'See the calendar →';
    return;
  }
  hubStatus.textContent = `Latest: ${latest.title}`;
  const link = createElement('a', '', `${latest.title} · ${formatDate(latest.date, { month: 'short', year: 'numeric' })}`);
  link.href = `${siteRoot}calendar/#mp-entry-${latest.date}`;
  numbers.replaceChildren('Latest: ', link);
}

/** @param {string} siteRoot the MicroPure pages root URL (baseurl-aware), ending in "/" */
export function initHomePage(siteRoot) {
  const { past, upcoming } = splitEntries(readCalendarEntries(), new Date());
  renderLatest(past[0], siteRoot);
  renderList('mp-home-latest', past, siteRoot, 'No milestones yet.');
  renderList('mp-home-upcoming', upcoming, siteRoot, 'No events on the calendar yet. Invite the team to yours.');
}
