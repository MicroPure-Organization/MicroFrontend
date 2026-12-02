import { accountsEnabled, checkLoginService, loginMember, signupMember } from './memberApi.js';
import { clearStatus, showStatus } from './mpDom.js';

const form = document.querySelector('#mp-signup');
const status = document.querySelector('#mp-signup-status');
const submit = form.querySelector('button[type="submit"]');
const retry = document.querySelector('#mp-signup-retry');
let serviceReady = false;

// Same check as the login page: don't let someone fill the form if the account service is down.
async function connect() {
  serviceReady = false;
  submit.disabled = true;
  retry.hidden = true;
  showStatus(status, 'Connecting to member accounts…', 'pending');
  try {
    await checkLoginService();
    serviceReady = true;
    submit.disabled = false;
    clearStatus(status);
  } catch (error) {
    // No backend configured yet: a calm notice, not an error, and nothing to retry.
    showStatus(status, error.message, accountsEnabled ? 'error' : 'pending');
    retry.hidden = !accountsEnabled;
  }
}

retry.addEventListener('click', connect);

form.elements.confirm.addEventListener('input', () => form.elements.confirm.setCustomValidity(''));

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const { name, uid, password, confirm } = form.elements;
  confirm.setCustomValidity(password.value === confirm.value ? '' : 'Passwords do not match.');
  if (!serviceReady || !form.reportValidity()) return;
  submit.disabled = true;
  showStatus(status, 'Creating your account…', 'pending');
  const account = { name: name.value.trim(), uid: uid.value.trim(), password: password.value };
  try {
    await signupMember(account);
    // Sign the new member straight in so they land on their profile and quiz.
    await loginMember({ uid: account.uid, password: account.password });
    window.location.assign(form.dataset.profileUrl);
  } catch (error) {
    showStatus(status, error.message, 'error');
    if (error.status === 0 || error.status >= 500) {
      serviceReady = false;
      retry.hidden = false;
    }
    submit.disabled = !serviceReady;
  }
});

connect();
