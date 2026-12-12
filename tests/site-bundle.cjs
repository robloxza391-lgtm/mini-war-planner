const assert = require('node:assert/strict');
const fs = require('node:fs');
const {join} = require('node:path');
const {tmpdir} = require('node:os');
const {execFileSync} = require('node:child_process');
const vm = require('node:vm');

const temp = fs.mkdtempSync(join(tmpdir(), 'mini-war-bundle-test-'));
try {
 for (const preview of [false, true]) {
  const bundle = join(temp, preview ? 'preview' : 'pages');
  execFileSync(process.execPath, [
   'scripts/stage-pages.cjs', bundle, ...(preview ? ['--preview-artwork'] : []),
  ]);
  const files = name => fs.readFileSync(join(bundle, name), 'utf8');
  const html = files('index.html');
  assert.equal(html.includes('data-preview-artwork="true"'), preview);
  assert.equal(fs.existsSync(join(bundle, 'assets')), preview);
  assert(fs.statSync(join(bundle, 'layout.js')).isFile());
  const layoutScript = html.indexOf('<script src="layout.js?');
  const appScript = html.indexOf('<script src="app.js?');
  assert(layoutScript >= 0 && appScript > layoutScript, 'load layout validation before the editor');


  const state = vm.createContext({document: {
   documentElement: {dataset: preview ? {previewArtwork: 'true'} : {}},
   createElement: tag => ({
    tag, children: [], style: {}, append(child) { this.children.push(child); },
    setAttribute() {},
   }),
  }});
  vm.runInContext(files('catalog.js')+'\n'+files('footprints.js'), state);
  const images = vm.runInContext('catalog.flatMap(t=>t.img?[t.img]:[])', state);
  if (preview) {
   assert.equal(fs.readdirSync(join(bundle, 'assets')).length, images.length);
   for (const path of images) assert(fs.statSync(join(bundle, path)).isFile());
  }
  const app = files('app.js');
  vm.runInContext(app.slice(app.indexOf('function buildingInitials('), app.indexOf('const catalogSearchIndex=')), state);
  const mark = vm.runInContext('createBuildingMark(catalog[0], "thumb")', state);
  if (preview) {
   assert.equal(mark.children[0].tag, 'img');
   assert.equal(mark.children[0].src, images[0]);
   mark.children[0].onerror();
  } else {
   assert.equal(mark.children.length, 0);
  }
  assert.equal(mark.textContent, 'BAR');
 }
 console.log('Site bundling checks passed for GitHub Pages and the private artwork preview.');
} finally {
 fs.rmSync(temp, {recursive: true, force: true});
}
