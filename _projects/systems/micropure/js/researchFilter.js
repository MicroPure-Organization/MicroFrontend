// ============================================
// researchFilter.js
// RESPONSIBILITY: The Research page's filter buttons (All / Experimental / Modeling).
// OCS grammar marks the selected pill with `accent fill`. The full table is in the page,
// so without JavaScript every paper still shows (and the buttons stay hidden).
// ============================================
const group = document.querySelector('[data-paper-filters]');
const rows = [...document.querySelectorAll('#mp-papers tbody tr')];
const count = document.getElementById('mp-paper-count');

if (group && rows.length) {
  const buttons = [...group.querySelectorAll('button[data-kind]')];
  const show = (kind) => {
    let shown = 0;
    rows.forEach((row) => {
      const match = !kind || row.dataset.kind === kind;
      row.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach((button) => {
      const selected = button.dataset.kind === kind;
      button.setAttribute('aria-pressed', String(selected));
      button.classList.toggle('accent', selected);
      button.classList.toggle('fill', selected);
    });
    count.textContent = `${shown} publication${shown === 1 ? '' : 's'}`;
  };
  buttons.forEach((button) => button.addEventListener('click', () => show(button.dataset.kind)));
  group.hidden = false;
}
