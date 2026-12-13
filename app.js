const $=id=>document.getElementById(id), c=$('board'),g=c.getContext('2d'),m=$('mini').getContext('2d');let objects=[],selected=new Set(),type=null,rot=false,mode='select',scale=4,ox=20,oy=20,grid=true,hover=null,drag=null,history=[],future=[];let filter='All';const clone=x=>JSON.parse(JSON.stringify(x));function snapshot(){history.push(clone(objects));if(history.length>100)history.shift();future=[]}function valid(o,ignore=new Set()){let [w,h]=dims(o);return o.x>=0&&o.y>=0&&o.x+w<=W&&o.y+h<=H&&!objects.some(a=>{if(ignore.has(a))return false;let [aw,ah]=dims(a);return o.x<a.x+aw&&o.x+w>a.x&&o.y<a.y+ah&&o.y+h>a.y})}function paint(o,alpha=1){
 const t=catalog[o.t], [w,h]=dims(o), width=w*scale, height=h*scale;
 g.save();
 g.globalAlpha=alpha;
 g.translate(ox+o.x*scale,oy+o.y*scale);
 g.fillStyle=t.color;
 g.fillRect(0,0,width,height);
 g.strokeStyle=selected.has(o)?'#ffb34e':'#101827';
 g.lineWidth=selected.has(o)?2:1;
 g.strokeRect(0,0,width,height);
 paintBuildingLabel(t.name,width,height);
 g.restore();
}

const buildingLabelCache=new Map();
let buildingLabelScale;
function paintBuildingLabel(name,width,height){
 if(width<12||height<12)return;
 if(scale!==buildingLabelScale){
  buildingLabelCache.clear();
  buildingLabelScale=scale;
 }
 const key=name+':'+width+':'+height;
 if(!buildingLabelCache.has(key))buildingLabelCache.set(key,fitBuildingLabel(name,width-6,height-6));
 const label=buildingLabelCache.get(key);
 if(!label)return;

 g.font=label.font;
 g.textAlign='center';
 g.textBaseline='middle';
 g.strokeStyle='#101827';
 g.lineWidth=1.6;
 g.lineJoin='round';
 g.fillStyle='#fff';
 for(const [index,line] of label.lines.entries()){
  const y=height/2+(index-(label.lines.length-1)/2)*label.lineHeight;
  g.strokeText(line,width/2,y);
  g.fillText(line,width/2,y);
 }
}

function fitBuildingLabel(name,width,height){
 const words=name.split(/\s+/);
 for(let size=Math.min(18,Math.floor(height));size>=7;size--){
  const font=`700 ${size}px system-ui`;
  g.font=font;
  const lineHeight=Math.ceil(size*1.15);
  if(words.some(word=>g.measureText(word).width>width))continue;
  const lines=[words[0]];
  for(const word of words.slice(1)){
   const last=lines.length-1;
   const candidate=lines[last]+' '+word;
   if(g.measureText(candidate).width<=width)lines[last]=candidate;
   else lines.push(word);
  }
  if(lines.length*lineHeight<=height)return {font,lineHeight,lines};
 }
 return null;
}

function draw(){g.clearRect(0,0,c.width,c.height);g.fillStyle='#172437';g.fillRect(ox,oy,W*scale,H*scale);if(grid){g.strokeStyle='#34435a';g.lineWidth=.5;g.beginPath();let step=scale<3?8:1;g.strokeStyle='#253448';for(let x=0;x<=W;x+=step){g.moveTo(ox+x*scale,oy);g.lineTo(ox+x*scale,oy+H*scale)}for(let y=0;y<=H;y+=step){g.moveTo(ox,oy+y*scale);g.lineTo(ox+W*scale,oy+y*scale)}g.stroke();g.beginPath();g.strokeStyle='#42536b';g.lineWidth=.8;for(let x=0;x<=W;x+=8){g.moveTo(ox+x*scale,oy);g.lineTo(ox+x*scale,oy+H*scale)}for(let y=0;y<=H;y+=8){g.moveTo(ox,oy+y*scale);g.lineTo(ox+W*scale,oy+y*scale)}g.stroke()}g.strokeStyle='#63728c';g.strokeRect(ox,oy,W*scale,H*scale);objects.forEach(o=>paint(o));if(type!==null&&hover&&mode==='select'&&hover.x>=0&&hover.y>=0&&hover.x<W&&hover.y<H){let o={t:type,x:hover.x,y:hover.y,r:rot};let [w,h]=dims(o);g.save();g.beginPath();g.rect(ox,oy,W*scale,H*scale);g.clip();paint(o,.55);g.strokeStyle=valid(o)?'#7df0ad':'#ff6262';g.strokeRect(ox+o.x*scale,oy+o.y*scale,w*scale,h*scale);g.restore()}if(drag?.kind==='area'&&hover){g.strokeStyle='#ffb34e';g.strokeRect(ox+drag.x*scale,oy+drag.y*scale,(hover.x-drag.x)*scale,(hover.y-drag.y)*scale)}m.fillStyle='#101b2c';m.fillRect(0,0,W,H);for(let o of objects){m.fillStyle=catalog[o.t].color;m.fillRect(o.x,o.y,...dims(o))}m.strokeStyle='#fff';m.strokeRect(-ox/scale,-oy/scale,c.width/scale,c.height/scale);$('zoom').textContent=Math.round(scale/4*100)+'%'}function numeric(v){if(typeof v!=='string')return null;let m=v.trim().match(/^\+?\$?([0-9][0-9,]*(?:\.[0-9]+)?)\s*([KMBT])?$/i);return m?Number(m[1].replace(/,/g,''))*({K:1e3,M:1e6,B:1e9,T:1e12}[m[2]?.toUpperCase()]||1):null}
function totals(){let a={cost:0,unknown:0,housing:0,jobs:0,military:0,strength:0};for(let o of objects){let t=catalog[o.t],s=t.stats||{},cost=typeof s.Cost==='string'&&s.Cost.startsWith('$')?numeric(s.Cost):null;if(cost===null)a.unknown++;else a.cost+=cost;let slots=numeric(s['Civilian Slots']);if(t.category==='Houses'&&slots!==null)a.housing+=slots;if(t.category==='Factories'&&slots!==null)a.jobs+=slots;if(t.category==='Military'){a.military+=numeric(s['Military Slots'])||0;a.strength+=numeric(s.Strength)||0}}return a}
function metric(root,k,v){let d=document.createElement('div');d.className='metric';localizeCaption(d,k);let b=document.createElement('b');if(typeof v==='function')localize(b,v);else b.textContent=v;d.append(b);root.append(d)}
function renderEconomy(root){let a=totals();metric(root,'Cash cost (Wiki snapshot)',()=>'$'+formatNumber(a.cost));metric(root,'Unknown / non-cash cost',a.unknown);metric(root,'Housing slots',a.housing);metric(root,'Factory civilian slots',a.jobs);metric(root,'Military slots (known)',a.military);metric(root,'Strength (known sum)',a.strength)}
function occupiedArea(){
 return objects.reduce((n,o)=>{const [w,h]=dims(o);return n+w*h},0);
}
function renderCalc(){
 const root=$('extra');
 root.replaceChildren();
 const heading=document.createElement('h3');
 localize(heading,'Calc');
 root.append(heading);
 metric(root,'Area',()=>formatNumber(occupiedArea())+' / '+formatNumber(W*H));
 metric(root,'Buildings',objects.length);
 renderEconomy(root);
 if(typeof showBonuses==='function')showBonuses(root);
}
function updateSelectionControls(){
 const count=selected.size;
 const item=type!==null?{t:type,r:rot}:count===1?[...selected][0]:null;
 const selection=$('selection');
 selection.replaceChildren();
 if(item){
  const [w,h]=dims(item);
  const position=count===1?` · X ${item.x} / Y ${item.y}`:'';
  selection.textContent=`${catalog[item.t].name} · ${w} × ${h}${position}`;
 }else{
  localizeCaption(selection,count?()=> (language==='ru'?'Выбрано: ':'Selected: ')+count:'Нет объектов');
 }
 $('rotate').disabled=type===null&&count!==1;
 $('copy').disabled=$('del').disabled=count===0;
 $('groupActions').hidden=count===0||type!==null;
 $('undo').disabled=history.length===0;
 $('redo').disabled=future.length===0;
}
function stats(){
 const root=$('stats'), area=occupiedArea();
 root.replaceChildren();
 metric(root,'Buildings',objects.length);
 metric(root,'Area used',()=>formatNumber(area/W/H*100,1)+'%');
 metric(root,'Free cells',()=>formatNumber(W*H-area));
 renderEconomy(root);
 updateSelectionControls();
 const counts={};
 objects.forEach(o=>counts[o.t]=(counts[o.t]||0)+1);
 $('counts').replaceChildren(...Object.entries(counts).map(([t,n])=>{
  const d=document.createElement('div');d.className='count';d.textContent=catalog[t].name+' × '+n;
  return d;
 }));
 if($('tabs').querySelector('.active')?.dataset.tabKey==='Calc')renderCalc();
 draw();
}
function buildCatalogSearchIndex(){
 return catalog.map((t,i)=>({
  t,i,footprint:footprintStatus(t),
  text:[t.name,t.category,t.rarity,tr(t.category,'ru'),tr(t.rarity,'ru'),`${t.w}x${t.h}`,`${t.w}×${t.h}`].join(' ').toLowerCase(),
 }));
}
function buildingInitials(name){
 const words=name.split(/\s+/);
 return (words.length===1?words[0].slice(0,3):words.slice(0,3).map(word=>word[0]).join('')).toUpperCase();
}
const previewArtwork=document.documentElement.dataset?.previewArtwork==='true';
const originalArtwork=new Map(catalog.map((building,id)=>[building,`artwork/${id}.webp`]));
function buildingArtworkPath(building){
 return building.img||originalArtwork.get(building);
}

function createBuildingMark(building,className){
 if(!previewArtwork)return null;
 const mark=document.createElement('div');
 mark.className=className+' buildingMark';
 mark.style.borderColor=building.color;
 mark.setAttribute('aria-hidden','true');
 const initials=buildingInitials(building.name);
 const path=buildingArtworkPath(building);
 if(path){
  const image=document.createElement('img');
  image.alt='';
  image.loading='lazy';
  image.onerror=()=>mark.textContent=initials;
  image.src=path;
  mark.append(image);
 }else{
  mark.textContent=initials;
 }
 return mark;
}
const catalogSearchIndex=buildCatalogSearchIndex();
function matchCatalog(query,rarity,category,footprintFilter){
 const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 return catalogSearchIndex.filter(({t,text,footprint})=>
  (!rarity||t.rarity===rarity)&&(category==='All'||t.category===category)&&
  (!footprintFilter||footprint===footprintFilter)&&words.every(word=>text.includes(word)));
}
const catalogButtons=new Map();
function setPressed(button,active){
 if(!button)return;
 button.classList.toggle('active',active);
 button.setAttribute('aria-pressed',String(active));
}
function setMode(value,placementType=null){
 const previousType=type;
 mode=value;
 type=placementType;
 if(type!==null){rot=false;selected.clear()}
 for(const button of document.querySelectorAll('[data-mode]'))setPressed(button,button.dataset.mode===mode);
 setPressed(catalogButtons.get(previousType),false);
 setPressed(catalogButtons.get(type),true);
 stats();
}
function renderCatalog(){
 const root=$('catalog'),sort=$('catalogSort').value;
 const matches=matchCatalog($('search').value,$('rarityFilter').value,filter,$('footprintFilter').value);
 root.replaceChildren();
 catalogButtons.clear();
 $('catalogResults').textContent=matches.length+' / '+catalog.length;
 if(!matches.length){
  const empty=document.createElement('p');empty.className='note';localize(empty,'No matching buildings');root.append(empty);return;
 }
 if(sort==='name')matches.sort((a,b)=>a.t.name.localeCompare(b.t.name));
 if(sort==='areaAsc'||sort==='areaDesc'){
  matches.sort((a,b)=>(a.t.w*a.t.h-b.t.w*b.t.h)*(sort==='areaAsc'?1:-1)||a.t.name.localeCompare(b.t.name));
 }
 const groups=new Map();
 for(const entry of matches){
  const key=sort==='default'?entry.t.rarity:'';
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(entry);
 }
 for(const [rarity,entries] of groups){
  const heading=document.createElement('div');heading.className='group';heading.style.color=entries[0].t.color;
  localize(heading,rarity?()=>tr(rarity)+' / '+entries.length:'Results');
  const row=document.createElement('div');row.className='tiles';root.append(heading,row);
  for(const {t,i} of entries){
   const button=document.createElement('button');button.className='tile';button.dataset.buildingIndex=i;
   catalogButtons.set(i,button);
   setPressed(button,type===i);
   localize(button,()=>Object.entries(t.stats||{}).map(([k,v])=>tr(k)+': '+v).join('\n'),'title');
   const thumb=createBuildingMark(t,'thumb');
   const name=document.createElement('div');name.className='name';name.textContent=t.name;
   const size=document.createElement('div');size.className='size';size.textContent=(t.provisionalFootprint?'~ ':'')+t.w+' × '+t.h;
   if(t.provisionalFootprint){
    size.classList.add('provisional');
    localize(size,'Approximate footprint','title');
   }
   if(thumb)button.append(thumb);
   else button.classList.add('tileTextOnly');
   button.append(name,size);
   button.onclick=()=>setMode('select',i);
   row.append(button);
  }
 }
}
function fit(){scale=Math.max(.5,Math.min((c.width-40)/W,(c.height-40)/H));ox=(c.width-W*scale)/2;oy=(c.height-H*scale)/2;draw()}function resize(){c.width=c.clientWidth;c.height=c.clientHeight;fit()}function point(e){let r=c.getBoundingClientRect();return {x:Math.floor((e.clientX-r.left-ox)/scale),y:Math.floor((e.clientY-r.top-oy)/scale)}}function hit(p){for(let i=objects.length-1;i>=0;i--){const o=objects[i],[w,h]=dims(o);if(p.x>=o.x&&p.x<o.x+w&&p.y>=o.y&&p.y<o.y+h)return o}}c.oncontextmenu=e=>e.preventDefault();c.onpointerdown=e=>{let p=point(e);hover=p;c.setPointerCapture(e.pointerId);if(mode==='pan'||e.button===1){drag={kind:'pan',x:e.clientX,y:e.clientY,ox,oy};return}if(e.button===2){let o=hit(p);if(o){snapshot();objects=objects.filter(a=>a!==o);selected.delete(o);stats()}return}if(mode==='area'){drag={kind:'area',...p};return}if(type!==null){let o={t:type,...p,r:rot};if(valid(o)){snapshot();objects.push(o);stats()}return}let o=hit(p);selected.clear();if(o){selected.add(o);drag={kind:'move',o,x:p.x,y:p.y,old:clone(o),before:clone(objects)}}stats()};c.onpointermove=e=>{hover=point(e);$('coords').textContent=hover.x>=0&&hover.y>=0&&hover.x<W&&hover.y<H?`X ${hover.x} / Y ${hover.y}`:'X — / Y —';if(drag?.kind==='pan'){ox=drag.ox+e.clientX-drag.x;oy=drag.oy+e.clientY-drag.y}else if(drag?.kind==='move'){let o={...drag.old,x:drag.old.x+hover.x-drag.x,y:drag.old.y+hover.y-drag.y};if(valid(o,new Set([drag.o])))Object.assign(drag.o,o)}draw()};
c.onpointercancel=()=>{
 const wasPanning=drag?.kind==='pan';
 if(drag?.kind==='move')Object.assign(drag.o,drag.old);
 drag=null;
 hover=null;
 if(wasPanning)draw();
 else stats();
};c.onpointerleave=()=>{if(!drag){hover=null;draw()}};
c.onpointerup=()=>{
 if(drag?.kind==='pan'){
  drag=null;
  draw();
  return;
 }
 if(drag?.kind==='area'&&hover){selected=new Set(objects.filter(o=>{let [w,h]=dims(o);return o.x<Math.max(drag.x,hover.x)&&o.x+w>Math.min(drag.x,hover.x)&&o.y<Math.max(drag.y,hover.y)&&o.y+h>Math.min(drag.y,hover.y)}))}if(drag?.kind==='move'&&(drag.o.x!==drag.old.x||drag.o.y!==drag.old.y)){history.push(drag.before);if(history.length>100)history.shift();future=[]}drag=null;stats()};
// Touch input defers editing until a single-finger tap is confirmed.
const touchPoints=new Map();
let touchStart=null,touchPinch=null,touchBlocked=false;
const originalDown=c.onpointerdown,originalMove=c.onpointermove,originalUp=c.onpointerup,originalCancel=c.onpointercancel;
function touchPair(){const [a,b]=[...touchPoints.values()];return {x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}}
c.onpointerdown=e=>{
 if(e.pointerType!=='touch'){originalDown(e);return}
 c.setPointerCapture(e.pointerId);touchPoints.set(e.pointerId,e);
 if(touchPoints.size===1){touchStart={event:e,ox,oy};touchBlocked=false}
 else{touchBlocked=true;touchStart=null;if(touchPoints.size===2)touchPinch=touchPair()}
};
c.onpointermove=e=>{
 if(e.pointerType!=='touch'){originalMove(e);return}
 if(!touchPoints.has(e.pointerId))return;touchPoints.set(e.pointerId,e);
 if(touchPoints.size===2&&touchPinch){const next=touchPair(),r=c.getBoundingClientRect();ox+=next.x-touchPinch.x;oy+=next.y-touchPinch.y;if(touchPinch.d>0&&next.d>0)zoom(next.d/touchPinch.d,next.x-r.left,next.y-r.top);touchPinch=next}
 else if(touchPoints.size===1&&touchStart&&!touchBlocked){const dx=e.clientX-touchStart.event.clientX,dy=e.clientY-touchStart.event.clientY;if(Math.hypot(dx,dy)>8||touchStart.moved){touchStart.moved=true;ox=touchStart.ox+dx;oy=touchStart.oy+dy;draw()}}
};
c.onpointerup=e=>{
 if(e.pointerType!=='touch'){originalUp(e);return}
 if(!touchPoints.has(e.pointerId))return;
 const tap=touchPoints.size===1&&touchStart&&!touchStart.moved&&!touchBlocked;
 touchPoints.delete(e.pointerId);touchPinch=null;
 if(tap){originalDown(e);originalUp(e)}
 if(!touchPoints.size){touchStart=null;touchBlocked=false}
};
c.onpointercancel=e=>{if(e.pointerType!=='touch'){originalCancel(e);return}touchPoints.delete(e.pointerId);touchStart=null;touchPinch=null;touchBlocked=touchPoints.size>0;hover=null;draw()};
function zoom(f,x=c.width/2,y=c.height/2){let s=Math.max(.5,Math.min(30,scale*f));ox=x-(x-ox)*s/scale;oy=y-(y-oy)*s/scale;scale=s;draw()}c.onwheel=e=>{e.preventDefault();let r=c.getBoundingClientRect();zoom(e.deltaY<0?1.15:1/1.15,e.clientX-r.left,e.clientY-r.top)};$('mini').onclick=e=>{let r=e.target.getBoundingClientRect();if(!r.width||!r.height)return;ox=c.width/2-(e.clientX-r.left)*W/r.width*scale;oy=c.height/2-(e.clientY-r.top)*H/r.height*scale;draw()};function rotate(){if(type!==null){rot=!rot;updateSelectionControls();draw();return}if(selected.size===1){let o=[...selected][0],n={...o,r:!o.r};if(valid(n,selected)){snapshot();Object.assign(o,n);stats()}}}function del(){if(selected.size){snapshot();objects=objects.filter(o=>!selected.has(o));selected.clear();stats()}}function copy(){let group=[...selected];if(!group.length)return;for(let dx=1;dx<W;dx++){let next=group.map(o=>({...o,x:o.x+dx}));if(next.every(o=>valid(o))){snapshot();objects.push(...next);selected=new Set(next);stats();return}}alert(tr('Нет свободного места справа'))}function restore(a){objects=a;selected.clear();stats()}$('undo').onclick=()=>{if(history.length){future.push(clone(objects));restore(history.pop())}};$('redo').onclick=()=>{if(future.length){history.push(clone(objects));restore(future.pop())}};
function applyLayout(next){snapshot();objects=next;selected.clear();stats()}
function load(data){applyLayout(validateLayout(data))}
$('save').onclick=()=>{try{localStorage.setItem('mw2',JSON.stringify({objects}));localize($('hint'),'Сохранено')}catch(e){alert(tr('Сохранение недоступно'))}};$('export').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:2,objects})],{type:'application/json'}));a.download='mini-war-base.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};$('import').onclick=()=>$('file').click();$('file').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>5*1024*1024)throw Error('size');load(JSON.parse(await file.text()))}catch(err){alert(tr('Неверный файл схемы или файл больше 5 МБ'))}finally{e.target.value=''}};$('grid').onclick=()=>{grid=!grid;$('grid').classList.toggle('active',grid);draw()};$('fit').onclick=fit;$('plus').onclick=()=>zoom(1.2);$('minus').onclick=()=>zoom(1/1.2);$('rotate').onclick=rotate;$('del').onclick=del;$('copy').onclick=copy;$('search').oninput=renderCatalog;document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));document.onkeydown=e=>{if(e.target.matches('input,textarea,select,[contenteditable=true]'))return;if(e.key==='Escape')setMode('select');if(e.key.toLowerCase()==='r')rotate();if(e.key==='Delete')del();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'){e.preventDefault();$('redo').click()}};setMode('select');$('grid').classList.add('active');new ResizeObserver(resize).observe(c);try{let s=localStorage.getItem('mw2');if(s)load(JSON.parse(s))}catch(e){}stats();

const filters=['All',...new Set(catalog.map(t=>t.category))];
function setCatalogCategory(category){
 filter=category;
 for(const button of $('filters').children)setPressed(button,button.dataset.category===filter);
 renderCatalog();
}
for(const category of filters){
 const button=document.createElement('button');
 button.dataset.category=category;
 localize(button,category);
 setPressed(button,category===filter);
 button.onclick=()=>setCatalogCategory(category);
 $('filters').append(button);
}
const viewOptions=$('viewOptions');
viewOptions.onkeydown=e=>{
 if(e.key==='Escape'&&viewOptions.open){
  e.stopPropagation();
  viewOptions.open=false;
  viewOptions.querySelector('summary').focus();
 }
};
document.addEventListener('pointerdown',e=>{
 if(viewOptions.open&&!viewOptions.contains(e.target))viewOptions.open=false;
});
$('mapToggle').onclick=()=>{let el=document.querySelector('.mini');el.hidden=!el.hidden;$('mapToggle').classList.toggle('active',!el.hidden)};$('mapToggle').classList.add('active');
const baseTabs={Stats:null,Research:()=>renderResearch(),Team:()=>renderTeam(),Calc:renderCalc};
function addTab(key,render){
 const b=document.createElement('button');
 b.dataset.tabKey=key;
 localize(b,key);
 b.classList.toggle('active',key==='Stats');
 b.onclick=()=>{
  for(const tab of $('tabs').children)tab.classList.toggle('active',tab===b);
  $('statsPanel').hidden=!!render;
  $('extra').hidden=!render;
  if(render)render();else $('extra').replaceChildren();
 };
 $('tabs').append(b);
 return b;
}
for(const [key,render] of Object.entries(baseTabs))addTab(key,render);

for(const rarity of new Set(catalog.map(t=>t.rarity))){const option=document.createElement('option');option.value=rarity;localize(option,rarity);$('rarityFilter').append(option)}$('rarityFilter').onchange=renderCatalog;$('catalogSort').onchange=renderCatalog;$('footprintFilter').onchange=renderCatalog;$('catalogReset').onclick=()=>{$('search').value='';$('rarityFilter').value='';$('catalogSort').value='default';$('footprintFilter').value='';setCatalogCategory('All')};renderCatalog();
