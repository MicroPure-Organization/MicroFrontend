// ============================================
// memberApi.js
// RESPONSIBILITY: All requests to the MicroPure member accounts backend (login, signup, profile).
// The backend's origin is micropure_account_api_url in _config.yml; while it is empty, every call
// fails fast as "offline" and nothing is sent anywhere.
// ============================================
import { micropureAccountURI, fetchOptions } from '../../api/config.js';

const TEAM_CONTACT = 'email rmontes@micropuregenomics.com';

/** False until micropure_account_api_url is set in _config.yml. */
export const accountsEnabled = Boolean(micropureAccountURI);

export class MemberApiError extends Error {
  /** @param {boolean} offline true when the account service itself is unavailable, not this request */
  constructor(message, status, offline = false) {
    super(message);
    this.status = status;
    this.offline = offline;
  }
}

/** `body` is sent as JSON. */
export async function memberRequest(path, { method = 'GET', body, expectJson = true } = {}) {
  if (!micropureAccountURI) {
    throw new MemberApiError(`Member accounts are coming soon. Until then, ${TEAM_CONTACT} to reach the team.`, 0, true);
  }
  let response;
  try {
    response = await fetch(`${micropureAccountURI}${path}`, {
      ...fetchOptions,
      method,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new MemberApiError(`Cannot connect to MicroPure member accounts. Please try again, or ${TEAM_CONTACT}.`, 0, true);
  }
  if (response.ok && !expectJson) return {};
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 404 && !data?.message) {
      throw new MemberApiError(`Member accounts are not available on this server yet. Please ${TEAM_CONTACT}.`, 404, true);
    }
    throw new MemberApiError(data?.message || `Request failed (${response.status}).`, response.status);
  }
  if (!data || typeof data !== 'object') {
    throw new MemberApiError('The account service returned an unexpected response.', response.status);
  }
  return data;
}

export const signupMember = (account) => memberRequest('/api/micropure/signup', { method: 'POST', body: account });
export const loginMember = (credentials) => memberRequest('/api/login', { method: 'POST', body: credentials });
export const logoutMember = () => memberRequest('/api/login', { method: 'DELETE', expectJson: false });
export const loadMemberProfile = () => memberRequest('/api/micropure/profile');
export const loadInterestQuiz = () => memberRequest('/api/micropure/quiz');
export const saveMemberProfile = (profile) => memberRequest('/api/micropure/profile', { method: 'PUT', body: profile });

/** Like GET /api/jokes, this confirms the Flask resource is reachable before POSTing. */
export async function checkLoginService() {
  const service = await memberRequest('/api/login');
  if (service.service !== 'micropure-accounts' || service.status !== 'ready') {
    throw new MemberApiError('This server does not provide MicroPure member login.', 503);
  }
  return service;
}
