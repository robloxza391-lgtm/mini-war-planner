// Audits bundled records, not live game mechanics.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
function parseAssignedArray(src,variable){
 const prefix='const '+variable+'=';
 const start=src.indexOf(prefix);
 assert(start>=0,variable+' not found');
 const begin=src.indexOf('[',start+prefix.length);
 const end=src.indexOf('];',begin);
 assert(begin>=0&&end>begin,variable+' is not an array literal');
 return JSON.parse(src.slice(begin,end+1));
}
const catalog=parseAssignedArray(read('catalog.js'),'catalog');
const pending=parseAssignedArray(read('catalog-audit.js'),'pendingCatalog');
const source=JSON.parse(read('wiki-data.json'));
const report=JSON.parse(read('data-report.json'));
const imageFiles=new Set(),seen=new Set(),sourceRecords=new Map(source.map(x=>[x.name+'::'+x.source,x]));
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
 assert.match(t.source,/^\d+_Module_BuildingData_[A-Za-z]+\.txt$/);
 assert.equal(t.category==='Statues'&&t.provisionalFootprint
  ? (t.name==='Player Statue'?'BlackMarket':'Special') : t.category,
  record.category,'category differs from snapshot: '+t.name);
 if(t.img){
  assert.match(t.img,/^assets\/[\w]+\.webp$/);
  assert(!imageFiles.has(t.img),'image reused: '+t.img);
  imageFiles.add(t.img);
  const localId=t.img.match(/\d{10,}/)?.[0];
  assert(localId,'missing local asset ID: '+t.name);
  assert.equal(localId,record.image?.match(/\d{10,}/)?.[0],'image ID differs from snapshot: '+t.name);
  const image=fs.readFileSync(t.img);
  assert.equal(image.toString('ascii',8,12),'WEBP','invalid WebP header: '+t.img);
 }
 if(t.provisionalFootprint)assert(!t.img,'unexpected provisional catalog image: '+t.name);
}
assert.equal(catalog.length,report.matched);
assert.equal(imageFiles.size,report.images);
for(const t of catalog){assert(Number.isInteger(t.w)&&t.w>0);assert(Number.isInteger(t.h)&&t.h>0)}
for(const t of pending)assert(!('w' in t)&&!('h' in t),'unverified footprint: '+t.name);
const footprints=read('footprints.js');
const match=footprints.match(/const reportedSizeConflicts=([^;]+);/);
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

// Compare source dimensions separately from the editor footprints written into saves.
const reportedNames=new Set(report.sizeConflicts.map(([name])=>name));
const legacyDifferences=[], missingSize=[], tbdSize=[];
for(const t of catalog){
 if(t.provisionalFootprint||reportedNames.has(t.name))continue;
 const size=t.stats.Size;
 if(size===undefined){missingSize.push(t.name);continue}
 if(size==='TBD'){tbdSize.push(t.name);continue}
 const match=size.match(/^(\d+(?:\.\d+)?)\s*[x×]\s*(\d+(?:\.\d+)?)(?:\s+studs)?$/i);
 assert(match,'unrecognized Wiki size: '+t.name+' '+size);
 const snapshotSize=match.slice(1).map(Number);
 if(t.w!==snapshotSize[0]||t.h!==snapshotSize[1]){
  legacyDifferences.push({name:t.name,editorSize:[t.w,t.h],snapshotSize});
 }
}
assert.deepEqual(legacyDifferences,report.legacyFootprintDifferences);
const uiFootprintContext=vm.createContext({catalog,tr:value=>value,document:{documentElement:{}}});
vm.runInContext(footprints,uiFootprintContext);
const visibleDifferences=vm.runInContext(`JSON.stringify(catalog.flatMap(building=>{
 const snapshotSize=snapshotFootprintDifference(building);
 return snapshotSize?[{name:building.name,editorSize:[building.w,building.h],snapshotSize}]:[];
}))`,uiFootprintContext);
assert.deepEqual(JSON.parse(visibleDifferences),report.legacyFootprintDifferences,'footprint warnings differ from audit');
assert.deepEqual({missing:missingSize.length,tbd:tbdSize},report.legacyFootprintsWithoutSnapshotSize);

const app=read('app.js');
vm.runInContext(app.slice(app.indexOf('function buildCatalogSearchIndex('),app.indexOf('const catalogButtons=')),uiFootprintContext);
const matchNames=(query,rarity,category,status)=>JSON.parse(vm.runInContext(
 'JSON.stringify(matchCatalog(...'+JSON.stringify([query,rarity,category,status])+').map(({t})=>t.name))',
 uiFootprintContext,
));
assert.deepEqual(matchNames('','','All','conflict'),catalog.filter(t=>
 reportedNames.has(t.name)||legacyDifferences.some(row=>row.name===t.name)).map(t=>t.name));
assert.deepEqual(matchNames('','','All','provisional'),report.provisionalFootprints);
assert.deepEqual(matchNames('','','All','missing').sort(),[...missingSize,...tbdSize].sort());
assert.deepEqual(matchNames('Prototype Helipad','','All','conflict'),['Prototype Helipad']);
assert.deepEqual(matchNames('Soldier','','Statues','provisional'),['Soldier Statue']);
assert.deepEqual(matchNames('Clone Facility','','All','conflict'),[]);
assert.equal(matchNames('','','All','').length,catalog.length);


if(process.argv.includes('--history')){
 // A shallow CI checkout can run the snapshot checks without these revisions.
 for(const [revision,count] of [['693f918',143],['0ca2fb6',161],['09eaf1d',221]]){
  const historical=parseAssignedArray(execFileSync('git',['show',revision+':catalog.js'],{encoding:'utf8'}),'catalog');
  assert.equal(historical.length,count);
  for(const [id,t] of historical.entries()){
   const current=catalog[id];
   assert.equal(current.name,t.name,revision+' changed catalog ID '+id);
   if(reportedNames.has(t.name))continue;
   const resolved=report.resolvedSizeConflicts.find(item=>item.name===t.name);
   assert.deepEqual([current.w,current.h],resolved?.editorSize??[t.w,t.h],revision+' changed footprint: '+t.name);
   if(resolved)assert.deepEqual([t.w,t.h],resolved.previousEditorSize);
  }
 }
 console.log('Catalog IDs and legacy footprints verified across 143, 161 and 221-entry revisions.');
}
console.log('Source consistency OK: '+catalog.length+' records, '+imageFiles.size+' local images, '+legacyDifferences.length+' additional legacy footprint differences.');
