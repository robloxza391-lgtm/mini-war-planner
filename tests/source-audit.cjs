// Audits bundled records, not live game mechanics.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
function parseAssignedArray(path,variable){
 const src=read(path);
 const prefix='const '+variable+'=';
 const start=src.indexOf(prefix);
 assert(start>=0,variable+' not found');
 const begin=src.indexOf('[',start+prefix.length);
 const end=src.indexOf('];',begin);
 assert(begin>=0&&end>begin,variable+' is not an array literal');
 return JSON.parse(src.slice(begin,end+1));
}
const catalog=parseAssignedArray('catalog.js','catalog');
const pending=parseAssignedArray('catalog-audit.js','pendingCatalog');
const source=JSON.parse(read('wiki-data.json'));
const report=JSON.parse(read('data-report.json'));
const seen=new Set(),sourceRecords=new Map(source.map(x=>[x.name+'::'+x.source,x]));
assert.equal(sourceRecords.size,source.length,'duplicate module source key');
assert.equal(catalog.length,report.catalog);
assert.equal(source.length,report.moduleRows);
assert.equal(catalog.length+pending.length,source.length,'unaccounted source record');
for(const t of [...catalog,...pending]){
 assert(t.name&&t.source,'missing provenance');
 assert(!seen.has(t.name),'duplicate catalog name: '+t.name);
 seen.add(t.name);
 const record=sourceRecords.get(t.name+'::'+t.source);
 assert(record,'not in module snapshot: '+t.name);
 assert.equal(t.rarity,record.rarity,'rarity differs from snapshot: '+t.name);
 assert.deepEqual(t.stats,record.stats,'stats differ from snapshot: '+t.name);
}
assert.equal(catalog.length,report.matched);
for(const t of catalog){assert(Number.isInteger(t.w)&&t.w>0);assert(Number.isInteger(t.h)&&t.h>0)}
for(const t of pending)assert(!('w' in t)&&!('h' in t),'unverified footprint: '+t.name);
const details=read('details.js');
const match=details.match(/const reportedSizeConflicts=([^;]+);/);
assert(match,'UI conflict ledger missing');
const displayed=JSON.parse(match[1]);
const expected=Object.fromEntries(report.sizeConflicts.map(([name,...sizes])=>[name,sizes]));
assert.deepEqual(displayed,expected,'UI and report disagree');
for(const [name,sizes] of Object.entries(expected)){
 const t=catalog.find(t=>t.name===name);
 assert(t,'conflict references missing record: '+name);
 assert(sizes.length>1&&new Set(sizes.map(x=>x.join('x'))).size>1,'invalid conflict');
 assert(sizes.some(([w,h])=>w===t.w&&h===t.h),'editor dimensions absent from reported conflict');
}
console.log('Source consistency OK: '+catalog.length+' placeable, '+pending.length+' reference-only, '+Object.keys(expected).length+' conflicts.');
for(const {name,previousEditorSize,editorSize,evidence} of report.resolvedSizeConflicts){
 const record=catalog.find(t=>t.name===name);
 assert(record,'resolved footprint references missing record: '+name);
 assert(!Object.hasOwn(expected,name),'resolved footprint still has a conflict warning: '+name);
 assert.notDeepEqual(previousEditorSize,editorSize,'resolved footprint was not changed: '+name);
 assert.deepEqual([record.w,record.h],editorSize,'resolved footprint differs from catalog: '+name);
 assert(evidence,'missing evidence for resolved footprint: '+name);
}

assert.deepEqual(catalog.filter(t=>t.provisionalFootprint).map(t=>t.name),report.provisionalFootprints);
assert.equal(report.provisionalFootprints.length,78);
assert(catalog.slice(143,161).every(t=>t.category==='Statues'&&t.provisionalFootprint&&t.w===4&&t.h===4));

assert.equal(pending.length,0);
assert.equal(catalog.length,221);
assert(catalog.slice(161).every(t=>['Special','BlackMarket'].includes(t.category)&&t.provisionalFootprint&&t.w===4&&t.h===4));
