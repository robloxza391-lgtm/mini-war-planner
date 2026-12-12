const assert = require('node:assert/strict');
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const vm = require('node:vm');
const base = execFileSync('git', ['show', '76df766:app.js'], {encoding: 'utf8'});
const current = fs.readFileSync('app.js', 'utf8');
const read = file => fs.readFileSync(file, 'utf8');
const oldFilter = base.slice(base.indexOf('let matches=catalog.map'), base.indexOf("if($('catalogResults'))"))
 .replace('let matches=', '').split(';')[0];
const queries = [
 ['', '', 'All'], ['military', '', 'All'], ['завод 4×4', '', 'All'], ['winter', 'Winter', 'All'],
 ['farm', '', 'Factories'], ['helipad mythic', '', 'All'], ['башня', '', 'Military'],
 ['4x4', '', 'Statues'], ['no matches', '', 'All'], ['зима', '', 'All'],
];
function build(source, old) {
 const nodes = new Map(), stats = {tiles: 0, renders: 0};
 const element = () => ({
  children: [], style: {}, dataset: {}, value: '', replaceChildren() { this.children = []; },
  append(...children) { this.children.push(...children); },
  set className(value) { if (value.split(' ').includes('tile')) stats.tiles++; },
  classList: {toggle() {},add() {}}, setAttribute() {},
 });
 const lookup = id => {
  if (!nodes.has(id)) nodes.set(id, element());
  return nodes.get(id);
 };
 const ctx = vm.createContext({localStorage:{getItem:()=>null}, queries, statsStub: stats, $:lookup,
  document: {querySelectorAll:()=>[], documentElement:{}, getElementById:lookup, createElement:element},
 });
 vm.runInContext(read('catalog.js')+'\n'+read('locale.js')+'\n'+read('footprints.js')+'\n'+
  "let type=null,mode='select',rot=false,filter='All',selected=new Set();function draw(){}function stats(){}",ctx);
 const start = old ? 'function setMode(' : 'function buildCatalogSearchIndex(';
 vm.runInContext(source.slice(source.indexOf(start),source.indexOf('function fit(')),ctx);
 vm.runInContext(old
  ? 'function match(q,rarityFilter,filter){return ('+oldFilter+').map(({i})=>i)}'
  : 'function match(q,rarityFilter,filter){return matchCatalog(q,rarityFilter,filter).map(({i})=>i)}',ctx);
 const tiles = vm.runInContext("renderCatalog(); $('catalog').children[1].children[0]",ctx);
 const tileCount = stats.tiles;
 tiles.onclick();
 return {
  match: vm.runInContext('JSON.stringify(queries.map(args=>match(...args)))',ctx),
  selectNodes: stats.tiles-tileCount,
  run: vm.runInContext('(iterations)=>{let n=0;for(let i=0;i<iterations;i++)for(const args of queries)n+=match(...args).length;return n}',ctx),
 };
}
const before = build(base,true), after = build(current,false);
assert.equal(before.match,after.match);
const b=[], a=[];
const measure = impl => {
 const start=performance.now();
 const total=impl.run(300);
 return [performance.now()-start, total];
};
measure(before);measure(after);
for(let sample=0;sample<7;sample++){
 for(const [impl,bucket] of sample%2?[[after,a],[before,b]]:[[before,b],[after,a]]){
  const [elapsed,total]=measure(impl);
  assert.equal(total,300*JSON.parse(before.match).reduce((sum,rows)=>sum+rows.length,0));
  bucket.push(elapsed);
 }
}
const median = values => values.sort((x,y)=>x-y)[3].toFixed(1);
console.log({node:process.version, filtersPerSample:3000, samples:7, beforeMs:median(b), afterMs:median(a),
 beforeTilesOnChoice:before.selectNodes, afterTilesOnChoice:after.selectNodes});
