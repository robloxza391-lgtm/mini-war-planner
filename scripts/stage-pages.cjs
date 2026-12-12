const {copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync} = require('node:fs');
const {join, resolve} = require('node:path');
const vm = require('node:vm');

const [destination, option, ...extra] = process.argv.slice(2);
const previewArtwork = option === '--preview-artwork';
if (!destination || (option && !previewArtwork) || extra.length) {
 throw new Error('Usage: node scripts/stage-pages.cjs <new-output-directory> [--preview-artwork]');
}

const root = resolve(__dirname, '..');
const scripts = readdirSync(root, {withFileTypes: true})
 .filter(entry => entry.isFile() && entry.name.endsWith('.js'))
 .map(entry => entry.name);
const files = ['index.html', 'style.css', ...scripts];

// Require a fresh directory so an earlier build cannot leak archived files.
mkdirSync(destination);
for (const file of files) copyFileSync(join(root, file), join(destination, file));

const catalogSource = readFileSync(join(root, 'catalog.js'), 'utf8');
const buildingCount = vm.runInNewContext(catalogSource + '\n;catalog.length');
mkdirSync(join(destination, 'artwork'));
for (let id = 0; id < buildingCount; id++) {
 const path = join('artwork', id + '.webp');
 copyFileSync(join(root, path), join(destination, path));
}

if (previewArtwork) {
 const html = readFileSync(join(root, 'index.html'), 'utf8');
 if (!html.includes('<html ')) throw new Error('Missing root element in index.html');
 writeFileSync(join(destination, 'index.html'), html.replace('<html ', '<html data-preview-artwork="true" '));

 const assets = join(root, 'assets');
 mkdirSync(join(destination, 'assets'));
 for (const entry of readdirSync(assets, {withFileTypes: true})) {
  if (entry.isFile() && entry.name.endsWith('.webp')) {
   copyFileSync(join(assets, entry.name), join(destination, 'assets', entry.name));
  }
 }
}
console.log(`Staged ${files.length} website files and ${buildingCount} original illustrations.`);
if (previewArtwork) console.log('Included archived artwork for the private preview.');
