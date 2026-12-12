const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
for(const p of fs.readdirSync('.').filter(p=>p.endsWith('.js')))new vm.Script(read(p),{filename:p});
const ctx=vm.createContext({});
const app=read('app.js');
const dimensions=app.slice(app.indexOf('const W='),app.indexOf('let objects='))
 +app.slice(app.indexOf('const dims='),app.indexOf('const clone='));
vm.runInContext(read('catalog.js')+'\n'+dimensions,ctx);
vm.runInContext(app.slice(app.indexOf('function numeric('),app.indexOf('function totals(')),ctx);
vm.runInContext(read('economy.js').split('function economyPanel')[0],ctx);vm.runInContext(read('optimizer.js').split('let optPlan=')[0],ctx);
const cat=vm.runInContext('catalog',ctx);for(const t of cat){assert(Number.isInteger(t.w)&&t.w>0&&Number.isInteger(t.h)&&t.h>0);if(t.img)assert(fs.existsSync(t.img),t.img)}
for(const goal of ['value','space','income'])for(const budget of [0,150,5000,1000000]){const p=vm.runInContext('optimizeBase([], '+budget+', 40, '+JSON.stringify(goal)+')',ctx);assert(p.spent<=budget);assert(p.additions.length<=40);if(p.additions.length)assert(p.balance>=0);const grid=new Set();for(const o of p.additions){const t=cat[o.t],w=o.r?t.h:t.w,h=o.r?t.w:t.h;assert(o.x>=0&&o.y>=0&&o.x+w<=160&&o.y+h<=128);for(let y=o.y;y<o.y+h;y++)for(let x=o.x;x<o.x+w;x++){const k=y*160+x;assert(!grid.has(k));grid.add(k)}}}
console.log('Catalog, syntax and optimizer checks passed');

// Existing occupied cells must remain free of proposed additions.
const occupiedPlan=vm.runInContext('optimizeBase([{t:0,x:0,y:0,r:false}],1000000,40,"value")',ctx);
const first=cat[0];for(const o of occupiedPlan.additions)assert(o.x>=first.w||o.y>=first.h);
console.log('Existing-base overlap check passed');

vm.runInContext(read('construction.js').split('// UI')[0],ctx);
assert.equal(vm.runInContext('groupFits([{t:0,x:0,y:0,r:false}],[])',ctx),true);
assert.equal(vm.runInContext('groupFits([{t:0,x:-1,y:0,r:false}],[])',ctx),false);
assert.equal(vm.runInContext('groupFits([{t:0,x:0,y:0,r:false},{t:0,x:1,y:0,r:false}],[])',ctx),false);
assert.equal(vm.runInContext('groupFits([{t:0,x:0,y:0,r:false}],[{t:0,x:0,y:0,r:false}])',ctx),false);
assert.equal(vm.runInContext('shiftedGroup([{t:0,x:2,y:3}],5,-1)[0].x',ctx),7);
assert.equal(vm.runInContext('alignedGroup([{t:0,x:2,y:3},{t:0,x:12,y:20}],"left")[1].x',ctx),2);
console.log('Construction geometry checks passed');

vm.runInContext(read('settings.js').split('// UI')[0],ctx);
assert.equal(vm.runInContext('normalizePreferences(null).grid',ctx),true);
assert.equal(vm.runInContext('normalizePreferences({density:"invalid",grid:false}).density',ctx),'normal');
assert.equal(vm.runInContext('normalizePreferences({grid:false}).grid',ctx),false);
assert.equal(vm.runInContext('normalizePreferences({mapSide:"left"}).mapSide',ctx),'left');
console.log('Preferences normalization checks passed');

require('./source-audit.cjs');

vm.runInContext(app.slice(app.indexOf('function validateLayout('),app.indexOf('function applyLayout(')),ctx);
const checkLayout=data=>vm.runInContext('validateLayout('+JSON.stringify(data)+')',ctx);
assert.equal(checkLayout({objects:[]}).length,0);
assert.equal(checkLayout({version:2,objects:[{t:0,x:0,y:0,r:false,extra:1}]})[0].extra,undefined);
assert.equal(checkLayout({objects:[{t:0,x:0,y:0,r:false},{t:0,x:cat[0].w,y:0,r:false}]}).length,2);
assert.throws(()=>checkLayout({objects:[{t:0,x:0,y:0,r:false},{t:0,x:0,y:0,r:true}]}),/overlap/);
assert.throws(()=>checkLayout({objects:[{t:0,x:160,y:0,r:false}]}),/bounds/);
assert.throws(()=>checkLayout({objects:[{t:99999,x:0,y:0,r:false}]}),/invalid/);
assert.throws(()=>checkLayout({objects:[{t:0,x:0,y:0,r:0}]}),/invalid/);
assert.throws(()=>checkLayout({objects:null}),/format/);
console.log('Layout import validation checks passed');

// A layout saved with the 12×12 footprint can retain its objects at the right and bottom edges.
const cloneFacilityId=49;
assert.equal(cat[cloneFacilityId].name,'Clone Facility');
assert.deepEqual([cat[cloneFacilityId].w,cat[cloneFacilityId].h],[10,10]);
const legacyClone={t:cloneFacilityId,x:136,y:116,r:true};
const legacyLayout={version:2,objects:[legacyClone,{t:cloneFacilityId,x:148,y:116,r:false}]};
assert.equal(JSON.stringify(checkLayout(legacyLayout)),JSON.stringify(legacyLayout.objects));

const adjacentClone={t:cloneFacilityId,x:146,y:116,r:false};
const overlappingClone={...adjacentClone,x:145};
assert.doesNotThrow(()=>checkLayout({version:2,objects:[legacyClone,adjacentClone]}));
assert.throws(()=>checkLayout({version:2,objects:[legacyClone,overlappingClone]}),/overlap/);
assert.doesNotThrow(()=>checkLayout({version:2,objects:[{...legacyClone,x:150,y:118}]}));

vm.runInContext('let objects='+JSON.stringify([legacyClone])+';'+
 app.slice(app.indexOf('function valid('),app.indexOf('function paint(')),ctx);
assert.equal(vm.runInContext('valid('+JSON.stringify(adjacentClone)+')',ctx),true);
assert.equal(vm.runInContext('valid('+JSON.stringify(overlappingClone)+')',ctx),false);
console.log('Clone Facility legacy layout and placement checks passed');

const cloneEconomy=vm.runInContext('economyModel([{t:49}],100,{farm:0,market:0},{})',ctx);
assert.equal(cloneEconomy.income,0);
assert.deepEqual([...cloneEconomy.unknown],['Clone Facility']);


vm.runInContext(read('military.js').match(/function radiusOf[^\n]+/)[0],ctx);
vm.runInContext(read('statues.js').split('// UI')[0],ctx);
assert.equal(vm.runInContext("statueCoverage({t:catalog.findIndex(t=>t.name==='Soldier Statue'),x:0,y:0},[{t:0,x:8,y:0},{t:0,x:30,y:0}]).length",ctx),1);
assert.equal(vm.runInContext("statueCoverage({t:catalog.findIndex(t=>t.name==='Saluting Statue'),x:0,y:0},[{t:0,x:8,y:0}]).length",ctx),0);

assert.equal(vm.runInContext('statueScenario(100,20)',ctx),120);
assert.equal(vm.runInContext('statueScenario(-1,20)',ctx),null);
assert.equal(vm.runInContext('statueScenario(100,Infinity)',ctx),null);
assert.equal(vm.runInContext("statueEffectRows(catalog.find(t=>t.name==='Soldier Statue'))[0].value",ctx),'+20% Military Unit Damage');

require('./save-compatibility.cjs');

require('./site-bundle.cjs');
