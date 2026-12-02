// ============================================
// contactForm.js
// RESPONSIBILITY: The Partner page's "Start a conversation" form. It builds a mailto: draft in
// the visitor's own email app (as the company site does); nothing is sent or stored here.
// The audience cards above the form preselect its topic.
// ============================================
import { readForm, showStatus } from './mpDom.js';

/** The email draft for a filled-in form: { subject, body }. Pure, so it can be tested in Node. */
export function buildDraft({ name, email, organization, topic, message }) {
  const from = organization ? `${name}, ${organization}` : name;
  return {
    subject: `${topic}: ${from}`,
    body: `${message}\n\n${name}\n${organization ? `${organization}\n` : ''}${email}`,
  };
}

// Guarded so Node tests can import buildDraft without a page.
const form = typeof document === 'undefined' ? null : document.querySelector('#mp-contact');

if (form) {
  const status = form.querySelector('[data-form-status]');
  const topic = form.elements.topic;

  document.querySelectorAll('[data-topic]').forEach((link) => {
    link.addEventListener('click', () => {
      topic.value = link.dataset.topic;
      form.elements.name.focus({ preventScroll: true });
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const { subject, body } = buildDraft(readForm(form));
    const params = new URLSearchParams({ subject, body }).toString().replace(/\+/g, '%20');
    window.location.href = `mailto:${form.dataset.to}?${params}`;
    showStatus(status, 'Your email app should open with the draft. If it does not, email rmontes@micropuregenomics.com directly.', 'success');
  });
}
