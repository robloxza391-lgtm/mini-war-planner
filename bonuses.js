const territoryTypes=[['City',25,30,0,1],['Military Base',20,15,0,6],['Lab',20,15,5,6],['Garrison',15,10,0,6],['Camp',5,5,0,6],['Oil Rig',15,20,0,6]];
const generals=[['Farmer General',5,0],['President',10,0],['General of Doom',10,1],['Emperor',20,1],['Empress',25,1],['Toxic Overlord',30,1],['Warlord',30,2],['Shark Queen',30,2],['Death General',0,4],['Alien General',40,3]];
let profile={research:[],territories:{},generals:[],extraSlot:false};
function cleanProfile(p){return {research:[...new Set((Array.isArray(p?.research)?p.research:[]).filter(n=>researchData.some(r=>r.name===n)))],territories:Object.fromEntries(territoryTypes.map(([n,,,,max])=>[n,Math.min(max,Math.max(0,Math.floor(Number(p?.territories?.[n])||0)))])),generals:[...new Set((Array.isArray(p?.generals)?p.generals:[]).filter(n=>generals.some(g=>g[0]===n)))].slice(0,p?.extraSlot?3:2),extraSlot:!!p?.extraSlot}}
function validateImportedProfile(p){
 const isRecord=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
 if(!isRecord(p))throw Error('profile');
 for(const key of ['research','generals']){
  if(Object.hasOwn(p,key)&&(!Array.isArray(p[key])||p[key].some(name=>typeof name!=='string')))throw Error('profile');
 }
 if(Object.hasOwn(p,'extraSlot')&&typeof p.extraSlot!=='boolean')throw Error('profile');
 if(Object.hasOwn(p,'territories')){
  if(!isRecord(p.territories))throw Error('profile');
  for(const [name] of territoryTypes){
   if(!Object.hasOwn(p.territories,name))continue;
   const count=p.territories[name];
   if(typeof count!=='number'&&(typeof count!=='string'||!count.trim()))throw Error('profile');
   if(!Number.isFinite(Number(count)))throw Error('profile');
  }
 }
 return cleanProfile(p);
}
try{profile=cleanProfile(JSON.parse(localStorage.getItem('mw23profile')||'{}'))}catch{}
const has=n=>profile.research.includes(n), tier=(names,values)=>Math.max(0,...names.map((n,i)=>has(n)?values[i]:0));
function bonusTotals(){let b={population:0,money:0,speed:0,count:0,limit:8+tier(['Conqueror','Emperor'],[1,2]),generalPop:0};for(let [n,m,p,s] of territoryTypes){let q=profile.territories[n]||0;b.population+=q*p;b.money+=q*m;b.speed+=q*s;b.count+=q}for(let [n,p,l] of generals)if(profile.generals.includes(n)){b.generalPop+=p;b.limit+=l}b.civil=tier(['Civilians I','Civilians II','Civilians III'],[5,10,15]);b.house=has('Population')?objects.filter(o=>catalog[o.t].category==='Houses').length:0;b.researchSpeed=tier(['Laboratory','Research Facility'],[10,25]);b.market=tier(['Financier','Trader','Dealmaker','Price King','Businessman (Gems)'],[2,5,12,22,37]);b.farm=tier(['Fast Workers','Mass Production','Smart Factories'],[10,15,25]);return b}
function showBonuses(root){let b=bonusTotals();metric(root,'Territories',`${b.count} / ${b.limit}`);metric(root,'Territory cash bonus',`+${b.money}%`);metric(root,'Territory civilians',`+${b.population}`);metric(root,'General civilians',`+${b.generalPop}`);metric(root,'Research civilians',`+${b.civil+b.house}`);metric(root,'Known housing + bonuses',totals().housing+b.population+b.generalPop+b.civil+b.house);metric(root,'Research speed / territories',`+${b.researchSpeed}% / +${b.speed}%`);metric(root,'Market prices',`+${b.market}%`);metric(root,'Farm crop speed',`+${b.farm}%`);if(b.count>b.limit)note(root,'Territory limit exceeded.');}
function note(root,t){let p=document.createElement('p');p.className='note';localize(p,t);root.append(p)}
function persistProfile(){try{localStorage.setItem('mw23profile',JSON.stringify(profile))}catch{}}
function change(){persistProfile();stats();if(activeTab()==='Team')renderTeam()}
function activeTab(){return $('tabs').querySelector('.active')?.dataset.tabKey}
function check(root,label,value,fn){let l=document.createElement('label');l.className='bonusCheck';let i=document.createElement('input');i.type='checkbox';i.checked=value;i.onchange=()=>fn(i.checked);l.append(i);localizeCaption(l,label);root.append(l)}
function renderResearch(){let root=$('extra');root.replaceChildren();let h=document.createElement('h3');localize(h,'RESEARCH');root.append(h);note(root,'Wiki: Technology Tree. Higher tiers replace earlier tiers. Select completed research; prerequisites are shown but not enforced.');let search=document.createElement('input');localize(search,'Search research…','placeholder');localize(search,'Search research…','aria-label');root.append(search);let list=document.createElement('div');root.append(list);function drawList(){list.replaceChildren();for(let r of researchData.filter(r=>(r.name+' '+r.group+' '+r.effect).toLowerCase().includes(search.value.toLowerCase()))){let d=document.createElement('div');d.className='researchCard';check(d,()=>r.name,has(r.name),v=>{profile.research=v?[...profile.research,r.name]:profile.research.filter(n=>n!==r.name);change()});note(d,()=>r.group+' · '+r.effect);note(d,()=>r.cost+' · '+r.time);d.title=r.path;list.append(d)}}search.oninput=drawList;drawList()}
function renderTeam(){let root=$('extra');root.replaceChildren();let h=document.createElement('h3');localize(h,'TEAM / TERRITORIES');root.append(h);for(let [n,m,p,s,max] of territoryTypes){let l=document.createElement('label');l.className='territoryRow';localizeCaption(l,()=>`${tr(n)} (+${m}% / +${p})`);let i=document.createElement('input');i.type='number';i.min=0;i.max=max;i.value=profile.territories[n]||0;i.onchange=()=>{profile.territories[n]=Math.max(0,Math.min(max,Math.floor(Number(i.value)||0)));change()};l.append(i);root.append(l)}check(root,'Extra General slot (gamepass)',profile.extraSlot,v=>{profile.extraSlot=v;profile.generals=profile.generals.slice(0,v?3:2);change()});for(let [n,p,l] of generals)check(root,()=>language==='ru'?`${n} (+${p} к населению / +${l} к лимиту)`:`${n} (+${p} civilians / +${l} limit)`,profile.generals.includes(n),v=>{if(v&&profile.generals.length>=(profile.extraSlot?3:2)){renderTeam();return}profile.generals=v?[...profile.generals,n]:profile.generals.filter(x=>x!==n);change()});showBonuses(root);note(root,'Source: Territories. Cash and speed bonuses shown separately; combined income formula not verified.')}
function renderStatues(){let root=$('extra');root.replaceChildren();note(root,'Wiki statue reference. Local radius and stacking rules are not applied automatically.');for(let s of statueData){let d=document.createElement('details'),h=document.createElement('summary');h.textContent=s.name;d.append(h);note(d,()=>s.text);root.append(d)}}
const oldStats=stats;stats=function(){oldStats();showBonuses($('stats'))};
addTab('Statues',renderStatues);
const loadLayoutOnly=load;
load=function(data){
 if(!data||!Object.hasOwn(data,'profile')){loadLayoutOnly(data);return}
 const next=validateLayout(data);
 const nextProfile=validateImportedProfile(data.profile);
 profile=nextProfile;
 applyLayout(next);
 persistProfile();
 if(activeTab()==='Team')renderTeam();
 if(activeTab()==='Research')renderResearch();
};
$('export').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:2,objects,profile})],{type:'application/json'}));a.download='mini-war-base.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};const oldSave=$('save').onclick;$('save').onclick=()=>{oldSave();persistProfile()};stats();
