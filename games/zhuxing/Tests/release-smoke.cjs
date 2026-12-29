const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const entry = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const release = fs.readFileSync(path.join(root, 'Web', '逐星-折叠航路0.9.html'), 'utf8');
assert.equal(entry, release, 'portal entry must match the 0.9 release build');
assert.match(entry, /灯塔纪元 0\.9/);
assert.match(entry, /version:\s*6/);
console.log('zhuxing release smoke: 3 checks passed');
