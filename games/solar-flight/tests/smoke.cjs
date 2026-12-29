const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.match(html, /src="\.\/vendor\/three\.min\.js"/);
assert.ok(fs.statSync(path.join(root, 'vendor', 'three.min.js')).size > 500_000);
assert.doesNotMatch(html, /https?:\/\/(?:cdnjs|unpkg|cdn\.jsdelivr)/);
assert.match(html, /SOLAR_SAVE_KEY = 'solar-flight\.save\.v2'/);
assert.match(html, /data-key="w"/);
assert.match(html, /id="onboardStart"/);
assert.equal((html.match(/id="taskbar"/g) || []).length, 1);
assert.equal((html.match(/const MISSIONS = \[/g) || []).length, 1);
assert.equal((html.match(/\{ id: '/g) || []).filter(Boolean).length, 5);
console.log('solar-flight smoke: 8 checks passed');
