import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanEntries, isoDay, splitEntries, startMonth } from '../_projects/systems/micropure/js/calendarData.js';
import { buildDraft } from '../_projects/systems/micropure/js/contactForm.js';

const entries = cleanEntries([
  { date: '2026-11-16', title: 'Press story', type: 'Press' },
  { date: '2023-02-22', title: 'First award', type: 'Funding' },
  { date: 'soon', title: 'Bad date' },
  { date: '2026-08-13', title: '' },
  { date: '2027-02-08', title: 'Conference' },
]);

test('entries without a valid date or title are dropped, the rest sorted oldest first', () => {
  assert.deepEqual(entries.map((entry) => entry.title), ['First award', 'Press story', 'Conference']);
});

test('an entry without a type is treated as company news', () => {
  assert.equal(cleanEntries([{ date: '2025-07-21', title: 'Joins EvoNexus' }])[0].type, 'Company');
});

test('past entries come newest first and upcoming soonest first; today counts as upcoming', () => {
  const today = new Date(2026, 11, 1);
  const { past, upcoming } = splitEntries([...entries, { date: '2026-12-01', title: 'Today' }], today);
  assert.deepEqual(past.map((entry) => entry.title), ['Press story', 'First award']);
  assert.deepEqual(upcoming.map((entry) => entry.title), ['Conference', 'Today']);
});

test('isoDay uses the local date, not UTC', () => {
  assert.equal(isoDay(new Date(2026, 0, 5, 23, 30)), '2026-01-05');
});

test('the calendar opens on this month when something is coming up', () => {
  assert.equal(isoDay(startMonth(entries, new Date(2026, 11, 1))), '2026-12-01');
});

test('with nothing upcoming, the calendar opens on the latest entry\'s month', () => {
  const pastOnly = entries.filter((entry) => entry.date < '2027-01-01');
  assert.equal(isoDay(startMonth(pastOnly, new Date(2026, 11, 1))), '2026-11-01');
});

test('the contact draft names the topic and sender and keeps the reply address', () => {
  const draft = buildDraft({ name: 'Ada', email: 'ada@lab.org', organization: 'Lab', topic: 'Pilot Project', message: 'Hello' });
  assert.equal(draft.subject, 'Pilot Project: Ada, Lab');
  assert.equal(draft.body, 'Hello\n\nAda\nLab\nada@lab.org');
  assert.equal(buildDraft({ name: 'Ada', email: 'a@b.c', topic: 'General Inquiry', message: 'Hi' }).body, 'Hi\n\nAda\na@b.c');
});
