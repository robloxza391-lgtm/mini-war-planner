const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const read = file => fs.readFileSync(file, 'utf8');
const app = read('app.js');
const legacyBase = {
 version: 2,
 objects: [{t: 0, x: 0, y: 0, r: true}, {t: 49, x: 148, y: 116, r: false}],
};
const legacyTemplate = {name: 'Дом и завод', objects: legacyBase.objects};
const savedProfile = {research: ['Population'], territories: {City: 1}, generals: ['President'], extraSlot: false};
const storage = new Map([
 ['mwGallery', JSON.stringify([legacyTemplate])],
 ['mw23profile', JSON.stringify(savedProfile)],
]);
const controls = new Map();
let downloaded;
const ctx = vm.createContext({
 inputLegacyBase: legacyBase,
 localStorage: {
  getItem: key => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
 },
 $: id => {
  if (!controls.has(id)) controls.set(id, {querySelector: () => null});
  return controls.get(id);
 },
 addTab: () => {},
 document: {createElement: () => ({click() { assert.equal(this.download, 'mini-war-base.json'); }})},
 localize: () => {},
 metric: () => {},
 URL: {
  createObjectURL(blob) { downloaded = JSON.parse(blob.parts.join('')); return 'blob:save'; },
  revokeObjectURL() {},
 },
 Blob: class Blob {
  constructor(parts) { this.parts = parts; }
 },
 setTimeout: fn => fn(),
});
vm.runInContext(read('catalog.js') + '\n' + read('research.js'), ctx);
vm.runInContext(
 app.slice(app.indexOf('const W='), app.indexOf('let objects=')) +
 'let objects=[], selected=new Set(), history=[], future=[]; function stats(){}' +
 app.slice(app.indexOf('const dims='), app.indexOf('function paint(')) +
 app.slice(app.indexOf('function numeric('), app.indexOf('function metric(')) +
 app.slice(app.indexOf('function validateLayout('), app.indexOf("$('save').onclick")) +
 app.slice(app.indexOf("$('save').onclick"), app.indexOf("$('export').onclick")),
 ctx,
);
vm.runInContext(read('bonuses.js'), ctx);
vm.runInContext(read('gallery.js'), ctx);

const evaluate = code => vm.runInContext(code, ctx);
const state = code => JSON.parse(evaluate('JSON.stringify(' + code + ')'));

assert.deepEqual(state('gallerySaved'), [legacyTemplate]);
evaluate('load({objects: clone(gallerySaved[0].objects)})');
assert.deepEqual(state('objects'), legacyBase.objects);
assert.equal(state('profile').territories.City, 1, 'a layout without a profile keeps the current profile');
evaluate("$('save').onclick()");
assert.deepEqual(JSON.parse(storage.get('mw2')), {objects: legacyBase.objects});
evaluate("load(JSON.parse(localStorage.getItem('mw2')))");
assert.deepEqual(state('objects'), legacyBase.objects);

evaluate('load({...inputLegacyBase, profile: {territories: {Camp: 2}, generals: ["President"]}})');
evaluate("$('export').onclick()");
assert.equal(downloaded.version, 2);
assert.deepEqual(downloaded.objects, legacyBase.objects);
assert.equal(downloaded.profile.territories.Camp, 2);
assert.deepEqual(downloaded.profile.generals, ['President']);

const before = state('{objects, profile, history, future}');
const storedProfile = storage.get('mw23profile');
assert.throws(
 () => evaluate('load({objects: [], profile: {territories: {City: {toString: 1, valueOf: 1}}}})'),
 /Cannot convert object to primitive value/,
);
assert.deepEqual(state('{objects, profile, history, future}'), before);
assert.equal(storage.get('mw23profile'), storedProfile);
assert.throws(() => evaluate('load({objects: [{t: 9999, x: 0, y: 0, r: false}], profile: {}})'), /invalid/);
assert.deepEqual(state('{objects, profile, history, future}'), before);
assert.equal(storage.get('mw23profile'), storedProfile);

console.log('Version 2 export, local layout, gallery and atomic profile import checks passed');
