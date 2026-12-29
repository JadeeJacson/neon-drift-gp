const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const info = JSON.parse(fs.readFileSync(path.join(root, 'BUILD_INFO.json'), 'utf8'));
const assetPath = path.join(root, info.artifact);
const js = fs.readFileSync(assetPath, 'utf8');

assert.match(html, /assets\/index-[^"']+\.js/);
assert.equal(info.version, '0.4.0');
assert.match(js, /v0\.4/);
assert.equal(info.artifact_sha256, require('node:crypto').createHash('sha256').update(fs.readFileSync(assetPath)).digest('hex'));
console.log('black-ice release smoke: 4 checks passed');
