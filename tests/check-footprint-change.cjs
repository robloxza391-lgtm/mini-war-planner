const assert = require('node:assert/strict');
const fs = require('node:fs');
const {join} = require('node:path');
const {tmpdir} = require('node:os');
const {spawnSync} = require('node:child_process');

const temp = fs.mkdtempSync(join(tmpdir(), 'mini-war-footprint-test-'));
try {
 const edge = join(temp, 'edge.json');
 const overlap = join(temp, 'overlap.json');
 const clean = join(temp, 'fits.json');
 const invalid = join(temp, 'invalid.json');
 const clone = {t: 49, x: 150, y: 118, r: true};
 const neighbor = {t: 0, x: 12, y: 0, r: false};
 const fixtures = new Map([
  [edge, {version: 2, objects: [clone]}],
  [overlap, {objects: [{...clone, x: 2, y: 0, r: false}, neighbor]}],
  [clean, {version: 2, objects: [{...clone, x: 0, y: 30, r: false}]}],
  [invalid, {version: 99, objects: [clone]}],
 ]);
 for (const [path, data] of fixtures) fs.writeFileSync(path, JSON.stringify(data));

 const args = ['scripts/check-footprint-change.cjs', 'Clone Facility'];
 const run = (w, h, files) => spawnSync(process.execPath, [...args, w, h, ...files], {encoding:'utf8'});
 const results = run('12', '10', [...fixtures.keys()]);
 assert.equal(results.status, 1, results.stderr);
 const report = JSON.parse(results.stdout);
 assert.deepEqual(report.currentSize, [10, 10]);
 assert.deepEqual(report.proposedSize, [12, 10]);
 assert.deepEqual(report.layouts, [
  {path: edge, status: 'would-reject', instances: 1, reason: 'bounds', object: {index: 0, ...clone}},
  {
   path: overlap, status: 'would-reject', instances: 1, reason: 'overlap',
   object: {index: 1, ...neighbor}, otherObject: {index: 0, ...clone, x: 2, y: 0, r: false},
   cell: {x: 12, y: 0},
  },
  {path: clean, status: 'compatible', instances: 1},
  {path: invalid, status: 'invalid-baseline', reason: 'version'},
 ]);
 assert.equal(run('9', '9', [edge, overlap, clean]).status, 0);
 assert.equal(run('11.5', '10', [clean]).status, 2);
 for (const [path, data] of fixtures) assert.equal(fs.readFileSync(path,'utf8'), JSON.stringify(data));

 console.log('Footprint impact check passed for rotated map edges, overlap, and read-only legacy files.');
} finally {
 fs.rmSync(temp, {recursive: true, force: true});
}
