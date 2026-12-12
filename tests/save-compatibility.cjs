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
const brokenTemplate = {name: 'Повреждённая схема', objects: [{t: {toString: 1, valueOf: 1}, x: 0, y: 0, r: false}]};
const storage = new Map([
 ['mwGallery', JSON.stringify([legacyTemplate, brokenTemplate])],
 ['mw23profile', JSON.stringify(savedProfile)],
]);
const controls = new Map();
let downloaded;
const alerts = [];
const renders = [];
function element(tag) {
 return {
  tag, style: {}, children: [], querySelector: () => null, setAttribute() {},
  append(...children) { this.children.push(...children); },
  replaceChildren(...children) { this.children = children; },
  click() { assert.equal(this.download, 'mini-war-base.json'); },
  getContext() { return {fillRect() {}}; },
 };
}
const ctx = vm.createContext({
 inputLegacyBase: legacyBase,
 captureRender: value => renders.push(JSON.parse(value)),
 alert: value => alerts.push(value),
 tr: value => value,
 localStorage: {
  getItem: key => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
 },
 $: id => {
  if (!controls.has(id)) controls.set(id, element('div'));
  return controls.get(id);
 },
 addTab: () => {},
 document: {createElement: element, addEventListener() {}},
 localize: (node, label) => { if (typeof label === 'string') node.textContent = label; },
 setMode: () => {},
 confirm: () => true,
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
vm.runInContext(read('catalog.js') + '\n' + read('research.js') + '\n' + read('layout.js'), ctx);
vm.runInContext(
 'let objects=[], selected=new Set(), history=[], future=[]; function stats(){if(typeof profile!=="undefined")captureRender(JSON.stringify(profile))}' +
 app.slice(app.indexOf('const clone='), app.indexOf('function paint(')) +
 app.slice(app.indexOf('function numeric('), app.indexOf('function metric(')) +
 app.slice(app.indexOf('function applyLayout('), app.indexOf("$('save').onclick")) +
 app.slice(app.indexOf("$('save').onclick"), app.indexOf("$('export').onclick")) +
 app.slice(app.indexOf("$('import').onclick"), app.indexOf("$('grid').onclick")),
 ctx,
);
vm.runInContext(read('bonuses.js'), ctx);
vm.runInContext(read('economy.js').split('function economyPanel')[0], ctx);
vm.runInContext(read('optimizer.js').split('let optPlan=')[0],ctx);
vm.runInContext(read('gallery.js'), ctx);

const evaluate = code => vm.runInContext(code, ctx);
const state = code => JSON.parse(evaluate('JSON.stringify(' + code + ')'));

assert.deepEqual(state('gallerySaved'), [legacyTemplate, brokenTemplate]);
evaluate('galleryPanel()');
const cards = controls.get('extra').children.filter(node => node.tag === 'div');
assert.equal(cards.length, 6);
assert(cards.slice(0,4).every(card => card.children.some(node => node.tag === 'canvas')));
const legacyCard = cards.at(-2);
const brokenCard = cards.at(-1);
assert(brokenCard.children.some(node => node.textContent === 'Шаблон содержит неверные данные'));
assert.deepEqual(brokenCard.children.filter(node => node.tag === 'button').map(node => node.textContent), ['Удалить шаблон']);
legacyCard.children.find(node => node.textContent === 'Загрузить').onclick();
assert.deepEqual(state('objects'), legacyBase.objects);
assert.equal(state('profile').territories.City, 1, 'a layout without a profile keeps the current profile');
evaluate("$('save').onclick()");
assert.deepEqual(JSON.parse(storage.get('mw2')), {objects: legacyBase.objects});
evaluate("load(JSON.parse(localStorage.getItem('mw2')))");
assert.deepEqual(state('objects'), legacyBase.objects);

const renderCount = renders.length;
evaluate('load({...inputLegacyBase, profile: {territories: {Camp: "2"}, generals: ["President"]}})');
assert.equal(renders.length, renderCount + 1);
assert.equal(renders.at(-1).territories.Camp, 2, 'the first render sees the imported profile');
evaluate("$('export').onclick()");
assert.equal(downloaded.version, 2);
assert.deepEqual(downloaded.objects, legacyBase.objects);
assert.equal(downloaded.profile.territories.Camp, 2);
assert.deepEqual(downloaded.profile.generals, ['President']);

// A rectangular entry fits the lower-right corner only in its saved orientation.
const edge = state(`(() => {
 const t=catalog.findIndex(entry=>entry.w>entry.h);
 const {w,h}=catalog[t];return {t,x:W-h,y:H-w,r:true};
})()`);
async function importFile(contents, size = Buffer.byteLength(contents)) {
 const target = {value: 'test.json', files: [{size, text: async () => contents}]};
 await controls.get('file').onchange({target});
 assert.equal(target.value, '');
}
async function run(){
 const exported = downloaded;
 await importFile(JSON.stringify({...legacyBase, objects: [edge]}));
 assert.deepEqual(state('objects'), [edge]);
 await importFile(JSON.stringify(exported));
 assert.deepEqual(state('{objects, profile}'), {objects: exported.objects, profile: exported.profile});
 evaluate('selected.add(objects[0]); future.push([{t: 0, x: 8, y: 8, r: true}])');
 const before = state('{objects, profile, history, future, selected: [...selected]}');
 const storedProfile = storage.get('mw23profile');
 for (const [file, size] of [
  ['{broken'],
  ['{"version":2}'],
  [JSON.stringify({...legacyBase, version: 3})],
  [JSON.stringify({...legacyBase, version: '2'})],
  [JSON.stringify({...legacyBase, profile: null})],
  [JSON.stringify({...legacyBase, profile: []})],
  [JSON.stringify({...legacyBase, profile: {research: 'Population'}})],
  [JSON.stringify({...legacyBase, profile: {generals: [42]}})],
  [JSON.stringify({...legacyBase, profile: {extraSlot: 'false'}})],
  [JSON.stringify({...legacyBase, profile: {territories: []}})],
  [JSON.stringify({...legacyBase, profile: {territories: {City: {toString: 1, valueOf: 1}}}})],
  [JSON.stringify({...legacyBase, profile: {territories: {City: 'garbled'}}})],
  [JSON.stringify({...legacyBase, objects: [{...edge, x: edge.x + 1}]})],
  [JSON.stringify({...legacyBase, objects: [{...edge, r: false}]})],
  [JSON.stringify({...legacyBase, objects: [{t: 0, x: 0, y: 0}]})],
  [JSON.stringify({...legacyBase, objects: [edge, edge], profile: {}})],
  [JSON.stringify({...legacyBase, objects: [{...edge, t: 9999}], profile: {}})],
  [JSON.stringify(legacyBase), 5 * 1024 * 1024 + 1],
 ]) {
  const priorAlerts = alerts.length;
  await importFile(file, size);
  assert.equal(alerts.length, priorAlerts + 1, file);
  assert.deepEqual(state('{objects, profile, history, future, selected: [...selected]}'), before);
  assert.equal(storage.get('mw23profile'), storedProfile);
 }
 // Gallery uses the same layout validator, and stores layouts without profiles.
 assert.throws(() => evaluate('load({objects: [{t: 0, x: 0, y: 0}]})'), /invalid/);
 assert.deepEqual(state('{objects, profile, history, future, selected: [...selected]}'), before);
 evaluate(`
  let type=49,language='ru',ox=0,oy=0,scale=4;
  const c={width:640,height:512}, outlineCalls=[];
  const g={save(){},restore(){},setLineDash(){},fillRect(){},strokeRect(...args){outlineCalls.push(args)}};
  function draw(){}
  function createBuildingMark(){return document.createElement('span')}
 `);
 vm.runInContext(['footprints.js','grid-reference-data.js','grid-reference.js','details.js'].map(read).join('\n'),ctx);
 evaluate('load({objects:[{t:49,x:150,y:118,r:true}]})');
 const detail = controls.get('buildingDetails').children.find(node => node.className === 'footprintCheck');
 const form = detail.children.find(node => node.tag === 'form');
 const result = detail.children.find(node => node.tag === 'p');
 const locate = detail.children.find(node => node.tag === 'button');
 const [width,height] = form.children.filter(node => node.tag === 'label').map(label => label.children[0]);
 const snapshot = state('{objects, profile, history, future, catalog}');
 const submit = (w,h) => {
  width.valueAsNumber=w;
  height.valueAsNumber=h;
  form.onsubmit({preventDefault(){}});
  return result.textContent;
 };
 assert.match(submit(12,10),/X 150, Y 118.*за карту/);
 assert.equal(locate.hidden,false);
 locate.onclick();
 assert.deepEqual(state('footprintPreview.cell'),{x:155,y:128});
 assert.deepEqual(state('outlineCalls.slice(-2)'),[[298,214,40,48],[318,254,4,4]]);
 assert.deepEqual(state('[ox,oy]'),[-302,-258]);
 assert.deepEqual(state('{objects, profile, history, future, catalog}'),snapshot);
 assert.match(submit(10,10),/Проверено экземпляров: 1/);
 assert.equal(locate.hidden,true);
 assert.equal(state('footprintPreview'),null);
 assert.match(submit(11.5,10),/целые размеры/);
 assert.deepEqual(state('{objects, profile, history, future, catalog}'),snapshot);
 evaluate('load({objects:[{t:49,x:0,y:0,r:false},{t:0,x:10,y:0,r:false}]})');
 assert.equal(result.textContent,'','clear the result after the layout changes');
 assert.match(submit(11,10),/X 10, Y 0: Clone Facility и Barracks/);
 locate.onclick();
 assert.deepEqual(state('footprintPreview'),{x:0,y:0,width:11,height:10,cell:{x:10,y:0}});
 assert.deepEqual(state('outlineCalls.at(-1)'),[318,254,4,4]);
 form.oninput();
 assert.equal(state('footprintPreview'),null);
 evaluate('load({objects:[]})');
 assert.match(submit(10,10),/пока нет/);
 console.log('Version 2 round-trip, gallery, atomic rejection and read-only footprint form checks passed');
}
run().catch(error => { console.error(error); process.exitCode = 1; });
