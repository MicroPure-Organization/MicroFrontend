// ============================================
// mpSettings.js
// RESPONSIBILITY: The MicroPure settings page (navigation/settings.md):
//   1. Account: change the display name, sign out.
//   2. Preferences: start the OCS preferences panel (preferences.js / preferences-layout.js,
//      copied from Open-Coding-Society/pages) and switch its three tabs.
// ============================================
import { loadMemberProfile, saveMemberProfile, logoutMember } from './memberApi.js';
import { clearStatus, showStatus } from './mpDom.js';
import { PreferencesAPI, initializePreferences } from './preferences.js';
import { initPreferencesLayout } from './preferences-layout.js';

const root = document.querySelector('#mp-settings');

// ---------- 1. Account ----------

const status = document.querySelector('#mp-settings-status');
const signedOut = document.querySelector('#mp-settings-signed-out');
const nameForm = document.querySelector('#mp-settings-name');
const nameInput = document.querySelector('#mp-settings-display-name');
const logout = document.querySelector('#mp-settings-logout');
let profile = null;

// The account service saves the name together with the interest quiz answers (PUT /api/micropure/profile
// takes both), so a member who has not finished the quiz is sent to My profile to do that first.
async function saveName(event) {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!profile?.completed) {
    showStatus(status, 'Finish the interest quiz on Interests & membership first; your name is saved with it.', 'error');
    return;
  }
  const submit = nameForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  showStatus(status, 'Saving your name…', 'pending');
  try {
    profile = await saveMemberProfile({ name, answers: profile.answers });
    nameInput.value = profile.name;
    showStatus(status, 'Saved. Your new name shows at the top of every page.', 'success');
    // Update the header right away instead of waiting for the next page.
    document.dispatchEvent(new CustomEvent('mp:member', { detail: profile }));
  } catch (error) {
    showStatus(status, error.message, 'error');
  } finally {
    submit.disabled = false;
  }
}

async function loadAccount() {
  try {
    profile = await loadMemberProfile();
    nameInput.value = profile.name || '';
    nameForm.hidden = false;
    clearStatus(status);
  } catch (error) {
    // 401: not signed in. Anything else: the account service is unreachable.
    if (error.status === 401) {
      signedOut.hidden = false;
      clearStatus(status);
    } else {
      showStatus(status, error.message, 'error');
    }
  }
}

logout.addEventListener('click', async () => {
  logout.disabled = true;
  try {
    await logoutMember();
    window.location.assign(root.dataset.loginUrl);
  } catch (error) {
    showStatus(status, error.message, 'error');
    logout.disabled = false;
  }
});
nameForm.addEventListener('submit', saveName);
loadAccount();

// ---------- 2. Preferences ----------

// Language menu: one option per language in the site engine's list (assets/js/user-preferences.js),
// A to Z, so the menu and the Google Translate widget always offer the same languages. Runs before
// initializePreferences so a saved language can be selected when the form fills.
const languageSelect = document.getElementById('pref-language');
const languages = Object.values(window.SitePreferences?.LANGUAGES || {})
  .filter((language) => language.code)
  .sort((a, b) => a.name.localeCompare(b.name));
languageSelect.append(...languages.map((language) => new Option(language.name, language.code)));

// Language search: typing narrows the menu to languages whose name or code contains the text
// (Filipino is listed as "Filipino (Tagalog)", so "tagalog" finds it). The menu is rebuilt rather
// than hiding options, because Safari ignores hidden <option>s. Default and the language the visitor
// actually chose (saved, or picked by hand in the menu) always stay listed; a language the search
// picked for them does not, so old search results don't linger. The first match is selected so the
// menu shows the result straight away, and Save keeps it.
const languageSearch = document.getElementById('pref-language-search');
const languageCount = document.getElementById('pref-language-search-count');
const defaultOption = languageSelect.options[0];
const normalize = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
let chosenLanguage = '';
document.addEventListener('prefs:loaded', () => { chosenLanguage = languageSelect.value; });
languageSelect.addEventListener('change', (event) => { if (event.isTrusted) chosenLanguage = languageSelect.value; });

function filterLanguages() {
  const query = normalize(languageSearch.value);
  const current = languageSelect.value;
  const matches = query
    ? languages.filter((language) => normalize(language.name).includes(query) || language.code.toLowerCase() === query)
    : languages;
  const shown = new Set(matches.map((language) => language.code));
  const kept = languages.filter((language) => shown.has(language.code) || language.code === chosenLanguage);
  languageSelect.replaceChildren(defaultOption, ...kept.map((language) => new Option(language.name, language.code)));

  const next = !query || shown.has(current) ? current : (matches[0]?.code ?? chosenLanguage);
  languageSelect.value = kept.some((language) => language.code === next) ? next : '';
  if (languageSelect.value !== current) languageSelect.dispatchEvent(new Event('change'));

  const text = languageSearch.value.trim();
  languageCount.textContent = !query
    ? `${languages.length} languages`
    : matches.length
      ? `${matches.length} ${matches.length === 1 ? 'language matches' : 'languages match'} "${text}"`
      : `No language matches "${text}"`;
}
languageSearch.addEventListener('input', filterLanguages);
// Enter moves to the menu instead of submitting anything.
languageSearch.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') { event.preventDefault(); languageSelect.focus(); }
});
languageCount.textContent = `${languages.length} languages`;

// MicroPure accounts have no preferences storage yet, and the OCS Spring endpoints these
// call (/api/user/preferences) belong to a different login. Keep preferences in this
// browser's localStorage only, the same path OCS uses for guests.
PreferencesAPI.checkLogin = async () => false;
PreferencesAPI.get = async () => null;
PreferencesAPI.set = async () => false;
PreferencesAPI.delete = async () => false;
initializePreferences(null, null);
initPreferencesLayout();

// Appearance / Language & voice / Head tracking: each tab shows #tab-content-<name>.
const tabs = [...document.querySelectorAll('.mp-settings__tab')];
function selectTab(name) {
  tabs.forEach((tab) => {
    const selected = tab.dataset.tab === name;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    const panel = document.getElementById(`tab-content-${tab.dataset.tab}`);
    if (panel) panel.hidden = !selected;
  });
}
tabs.forEach((tab) => tab.addEventListener('click', () => selectTab(tab.dataset.tab)));
selectTab('appearance');
