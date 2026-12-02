// ============================================
// homePage.js
// RESPONSIBILITY: Fill the home hub's one live line: the Calendar card's latest milestone,
// read from the calendar entries. The home page keeps to one screen, so it shows nothing else.
// ============================================
import { readCalendarEntries, splitEntries } from './calendarData.js';

/** Shows "Latest: <title>" on the Calendar hub card, or a plain link label when there is none. */
export function initHomePage() {
  const hubStatus = document.getElementById('mp-hub-latest');
  if (!hubStatus) {
    throw new Error('homePage.js: the Calendar hub card (#mp-hub-latest) is missing from the home page.');
  }
  const { past } = splitEntries(readCalendarEntries(), new Date());
  hubStatus.textContent = past.length ? `Latest: ${past[0].title}` : 'See what is coming up';
}
