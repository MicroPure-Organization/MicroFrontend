// ============================================
// calendarData.js
// RESPONSIBILITY: Read and sort the calendar entries (_data/micropure/calendar.yml, placed on the
// page as JSON by mp-calendar-data.html). Pure helpers, no rendering, so they can be tested in Node.
// ============================================

/** A local date as YYYY-MM-DD (not toISOString, which would shift to UTC). */
export const isoDay = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** Keep entries that have a valid date and a title, oldest first. */
export function cleanEntries(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((entry) => entry && DATE_PATTERN.test(String(entry.date)) && String(entry.title || '').trim())
    .map((entry) => ({ ...entry, date: String(entry.date), type: entry.type || 'Company' }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** Read the entries from the page's #mp-calendar-data script. */
export function readCalendarEntries(doc = document) {
  const script = doc.getElementById('mp-calendar-data');
  if (!script) return [];
  try {
    return cleanEntries(JSON.parse(script.textContent));
  } catch {
    return [];
  }
}

/** Past entries newest first, and today's or later entries soonest first. */
export function splitEntries(entries, today) {
  const todayKey = isoDay(today);
  return {
    past: entries.filter((entry) => entry.date < todayKey).reverse(),
    upcoming: entries.filter((entry) => entry.date >= todayKey),
  };
}

/**
 * The month the calendar opens on: this month when it has entries or something is coming up,
 * otherwise the month of the most recent entry, so the first view is never an empty grid.
 */
export function startMonth(entries, today) {
  const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const { past, upcoming } = splitEntries(entries, today);
  const monthKey = isoDay(today).slice(0, 7);
  if (upcoming.length || !past.length || past[0].date.startsWith(monthKey)) return thisMonth;
  const [year, month] = past[0].date.split('-').map(Number);
  return new Date(year, month - 1, 1);
}
