const {copyFileSync, mkdirSync, readdirSync} = require('node:fs');
const {join, resolve} = require('node:path');

const destination = process.argv[2];
if (!destination) throw new Error('Usage: node scripts/stage-pages.cjs <new-output-directory>');

const root = resolve(__dirname, '..');
const scripts = readdirSync(root, {withFileTypes: true})
 .filter(entry => entry.isFile() && entry.name.endsWith('.js'))
 .map(entry => entry.name);
const files = ['index.html', 'style.css', ...scripts];

// Require a fresh directory so an earlier build cannot leak archived files.
mkdirSync(destination);
for (const file of files) copyFileSync(join(root, file), join(destination, file));
console.log('Staged ' + files.length + ' website files.');
