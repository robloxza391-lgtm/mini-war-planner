const fs = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');
const {W, H, validateLayout} = require('../layout.js');

const catalogSource = fs.readFileSync(join(__dirname, '../catalog.js'), 'utf8');
const records = vm.runInNewContext(catalogSource + '\n;catalog');
const [name, rawWidth, rawHeight, ...paths] = process.argv.slice(2);
const width = Number(rawWidth), height = Number(rawHeight);
const id = records.findIndex(building => building.name === name);

if (id < 0 || !Number.isInteger(width) || !Number.isInteger(height) ||
    width < 1 || height < 1 || width > W || height > H || paths.length === 0) {
 console.error('Usage: node scripts/check-footprint-change.cjs "<catalog name>" <width> <height> <layout.json> ...');
 console.error('Use a name from the catalog and positive whole-cell dimensions within the map.');
 process.exitCode = 2;
} else {
 const candidate = records.slice();
 candidate[id] = {...records[id], w: width, h: height};
 const layouts = paths.map(path => inspectLayout(path, id, candidate));
 console.log(JSON.stringify({
  building: name,
  catalogId: id,
  currentSize: [records[id].w, records[id].h],
  proposedSize: [width, height],
  layouts,
 }, null, 2));
 if (layouts.some(result => result.status !== 'compatible')) process.exitCode = 1;
}

function inspectLayout(path, buildingId, candidate){
 let objects;
 try {
  if (fs.statSync(path).size > 5 * 1024 * 1024) throw Error('size');
  const data = JSON.parse(fs.readFileSync(path, 'utf8'));
  objects = validateLayout(data, records);
 } catch (error) {
  return {path, status: 'invalid-baseline', reason: error.code ?? error.message};
 }

 const instances = objects.filter(o => o.t === buildingId).length;
 try {
  validateLayout({objects}, candidate);
  return {path, status: 'compatible', instances};
 } catch (error) {
  const {objectIndex, otherIndex, cell} = error;
  return {
   path, status: 'would-reject', instances, reason: error.message,
   object: {index: objectIndex, ...objects[objectIndex]},
   ...(otherIndex===undefined?{}:{otherObject:{index:otherIndex,...objects[otherIndex]},cell}),
  };
 }
}
