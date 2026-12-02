// ============================================
// calendar.js
// RESPONSIBILITY: The Calendar page (navigation/calendar.md): an OCS calendar
// (ocs__card ocs__calendar large) showing a month of MicroPure's milestones and events, the
// "Coming up" list, and the full milestone list (OCS event cards), all from
// _data/micropure/calendar.yml. Calendar items link to their card in the list.
// ============================================
import { isoDay, readCalendarEntries, splitEntries, startMonth } from './calendarData.js';
import { buildEventCard } from './eventCard.js';
import { createElement } from './mpDom.js';

/** One id per entry (#mp-entry-<date>, with -2, -3 ... when two share a day). */
function entryIds(entries) {
  const seen = new Map();
  return new Map(entries.map((entry) => {
    const count = (seen.get(entry.date) || 0) + 1;
    seen.set(entry.date, count);
    return [entry, `mp-entry-${entry.date}${count > 1 ? `-${count}` : ''}`];
  }));
}

function dayCell(date, dayEntries, ids, today) {
  const key = isoDay(date);
  const cell = createElement('li', 'ocs__calendar-day');
  if (key === isoDay(today)) {
    cell.classList.add('is-today');
    cell.setAttribute('aria-current', 'date');
  }
  const longDate = date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  cell.setAttribute('aria-label', dayEntries.length ? `${longDate}: ${dayEntries.map((e) => e.title).join(', ')}` : longDate);
  // OCS day label: weekday, then the date in bold.
  const label = createElement('span', 'ocs__calendar-day-label', `${date.toLocaleDateString(undefined, { weekday: 'short' })} `);
  label.append(createElement('b', '', String(date.getDate())));
  cell.append(label, ...dayEntries.map((entry) => {
    const item = createElement('a', 'ocs__calendar-item', entry.title);
    item.dataset.type = entry.type;
    item.title = entry.amount ? `${entry.title} · ${entry.amount}` : entry.title;
    item.href = `#${ids.get(entry)}`;
    return item;
  }));
  return cell;
}

function initMonth(root, entries, ids, today) {
  const title = root.querySelector('.ocs__calendar-title');
  const note = root.querySelector('.ocs__calendar-note');
  const days = root.querySelector('.ocs__calendar-days');
  let shown = startMonth(entries, today);

  function render() {
    title.textContent = shown.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
    const byDay = new Map();
    entries.forEach((entry) => byDay.set(entry.date, [...(byDay.get(entry.date) || []), entry]));
    const cells = [];
    // Leading blanks keep the 1st under its weekday column.
    for (let blank = 0; blank < shown.getDay(); blank += 1) {
      const cell = createElement('li', 'ocs__calendar-day is-blank');
      cell.setAttribute('aria-hidden', 'true');
      cells.push(cell);
    }
    const count = new Date(shown.getFullYear(), shown.getMonth() + 1, 0).getDate();
    for (let day = 1; day <= count; day += 1) {
      const date = new Date(shown.getFullYear(), shown.getMonth(), day);
      cells.push(dayCell(date, byDay.get(isoDay(date)) || [], ids, today));
    }
    days.replaceChildren(...cells);
    const inMonth = entries.filter((entry) => entry.date.startsWith(isoDay(shown).slice(0, 7))).length;
    note.textContent = inMonth ? `${inMonth} entr${inMonth === 1 ? 'y' : 'ies'} this month` : 'Nothing on the calendar this month';
  }

  function move(months) {
    shown = months === 0 ? new Date(today.getFullYear(), today.getMonth(), 1)
      : new Date(shown.getFullYear(), shown.getMonth() + months, 1);
    render();
  }
  root.querySelector('[data-calendar-prev]').addEventListener('click', () => move(-1));
  root.querySelector('[data-calendar-next]').addEventListener('click', () => move(1));
  root.querySelector('[data-calendar-today]').addEventListener('click', () => move(0));
  render();
}

function renderList(container, entries, ids, emptyText) {
  if (!entries.length) {
    container.replaceChildren(createElement('p', 'ocs__text', emptyText));
    return;
  }
  container.replaceChildren(...entries.map((entry) => buildEventCard(entry, { id: ids.get(entry) })));
}

export function initCalendarPage({ calendar, upcoming, milestones, count }) {
  const today = new Date();
  const entries = readCalendarEntries();
  const ids = entryIds(entries);
  const split = splitEntries(entries, today);
  renderList(upcoming, split.upcoming, ids, 'No upcoming events yet. Want MicroPure at your conference or lab? Start a conversation on the Partner page.');
  renderList(milestones, split.past, ids, 'No milestones yet.');
  count.textContent = `${split.past.length} so far`;
  initMonth(calendar, entries, ids, today);
  // The list was just drawn, so a #mp-entry-... link from the home page can now find its target.
  if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
}
