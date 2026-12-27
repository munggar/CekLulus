// Run explicitly with internet access. No production credentials are required.
const {createHash} = require('node:crypto');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync(require.resolve('../index.html'), 'utf8');
const manifest = require('./assets.json');
async function verify() {
  for (const [url, expected] of Object.entries(manifest)) {
    const response = await fetch(url, {signal: AbortSignal.timeout(45000)});
    assert.ok(response.ok, url + ' HTTP ' + response.status);
    const digest = createHash('sha384').update(Buffer.from(await response.arrayBuffer())).digest('base64');
    assert.equal('sha384-' + digest, expected, url);
    if (html.includes('src="' + url + '"')) assert.ok(html.includes('src="' + url + '" integrity="' + expected + '"'), url);
    console.log('OK', url);
  }
}
verify().catch(error => { console.error(error); process.exitCode = 1; });
