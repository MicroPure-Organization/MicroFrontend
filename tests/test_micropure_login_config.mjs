import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// config.js is a Jekyll page; strip its front matter and fill the Liquid tags a build would.
const template = (await readFile(new URL('../assets/js/api/config.js', import.meta.url), 'utf8'))
  .replace(/^---\n---\n/, '')
  .replaceAll('{{ site.baseurl }}', '')
  .replaceAll('{{ site.google_client_id }}', '');

async function loadConfig(hostname, accountUrl) {
  const source = `const location = { hostname: ${JSON.stringify(hostname)} };\n${template
    .replace("{{ site.micropure_account_api_url | default: '' | jsonify }}", JSON.stringify(accountUrl))}`;
  return import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
}

for (const hostname of ['localhost', '127.0.0.1', 'micropure-organization.github.io']) {
  test(`member accounts stay off on ${hostname} until a backend is configured`, async () => {
    const api = await loadConfig(hostname, '');
    assert.equal(api.micropureAccountURI, '');
  });
}

test('a configured backend origin is used as is, on every host', async () => {
  for (const hostname of ['localhost', 'micropure-organization.github.io']) {
    const api = await loadConfig(hostname, 'https://accounts.example.org');
    assert.equal(api.micropureAccountURI, 'https://accounts.example.org');
  }
});
