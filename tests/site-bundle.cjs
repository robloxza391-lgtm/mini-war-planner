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
  const buildingCount = vm.runInContext('catalog.length', state);
  assert.equal(fs.existsSync(join(bundle, 'artwork')), preview);
  if (preview) {
   assert.equal(fs.readdirSync(join(bundle, 'artwork')).length, buildingCount);
   for (let id = 0; id < buildingCount; id++) {
    const image = fs.readFileSync(join(bundle, 'artwork', id + '.webp'));
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
   }
   assert.equal(fs.readdirSync(join(bundle, 'assets')).length, images.length);
   for (const path of images) assert(fs.statSync(join(bundle, path)).isFile());
  }
  const app = files('app.js');
  vm.runInContext(app.slice(app.indexOf('function buildingInitials('), app.indexOf('const catalogSearchIndex=')), state);
  const mark = vm.runInContext('createBuildingMark(catalog[0], "thumb")', state);
  const newMark=vm.runInContext('createBuildingMark(catalog.at(-1), "thumb")',state);
  if (preview) {
   assert.equal(mark.children[0].tag, 'img');
   assert.equal(mark.children[0].src, images[0]);
   mark.children[0].onerror();
   assert.equal(mark.textContent, 'BAR');
   assert.equal(newMark.children[0].src,`artwork/${buildingCount-1}.webp`);
  } else {
   assert.equal(mark, null);
   assert.equal(newMark, null);
  }
 }
 console.log('Site bundling checks passed for GitHub Pages and the private artwork preview.');
} finally {
 fs.rmSync(temp, {recursive: true, force: true});
}
