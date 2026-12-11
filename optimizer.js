// Greedy expansion planner. All costs and revenue use the existing catalog model.
function optimizeBase(base,budget,limit,goal){
 const occupied=new Uint8Array(W*H), additions=[];const unavailable=new Set();
 const mark=(o,v)=>{const [w,h]=dims(o);for(let y=o.y;y<o.y+h;y++)occupied.fill(v,y*W+o.x,y*W+o.x+w)};
 base.forEach(o=>mark(o,1));
 function place(t){const a=catalog[t];for(const r of [false,true]){if(r&&a.w===a.h)continue;const w=r?a.h:a.w,h=r?a.w:a.h;for(let y=0;y<=H-h;y++)for(let x=0;x<=W-w;x++){let ok=true;for(let j=y;j<y+h&&ok;j++)for(let i=x;i<x+w;i++)if(occupied[j*W+i]){ok=false;break}if(ok)return {t,x,y,r}}}return null}
 const entries=catalog.map((t,i)=>({i,t,cost:t.stats?.Cost?.startsWith('$')?numeric(t.stats.Cost):null,slots:numeric(t.stats?.['Civilian Slots']),area:t.w*t.h})).filter(e=>e.cost>0&&e.slots>0&&e.area>0);
 const houses=entries.filter(e=>e.t.category==='Houses').sort((a,b)=>goal==='space'?a.area/a.slots-b.area/b.slots:a.cost/a.slots-b.cost/b.slots);
 const factories=entries.filter(e=>e.t.category==='Factories').map(e=>({...e,income:economyModel([{t:e.i}],100,{farm:0,market:0},econPrices).income})).filter(e=>e.income>0&&Number.isFinite(e.income));
 let balance=0,spent=0,income=0;
 for(const o of base){const t=catalog[o.t],s=numeric(t.stats?.['Civilian Slots'])||0;balance+=t.category==='Houses'?s:t.category==='Factories'?-s:0}
 while(additions.length<limit){
  const ranked=factories.map(f=>{const h=houses[0],n=Math.max(0,Math.ceil((f.slots-balance)/(h?.slots||1)));return {f,score:f.income/(goal==='space'?f.area+n*(h?.area||0):goal==='income'?1:f.cost+n*(h?.cost||0))}}).sort((a,b)=>b.score-a.score);
  let accepted=false;
  for(const {f} of ranked){
   if(spent+f.cost>budget)continue;
   if(unavailable.has(f.i))continue;const fo=place(f.i);if(!fo){unavailable.add(f.i);continue;}mark(fo,1);
   const batch=[fo];let cost=f.cost,bal=balance-f.slots;
   while(bal<0&&additions.length+batch.length<limit){
    let found=false;for(const h of houses){if(spent+cost+h.cost>budget)continue;const o=place(h.i);if(!o)continue;mark(o,1);batch.push(o);cost+=h.cost;bal+=h.slots;found=true;break}if(!found)break;
   }
   if(bal<0||additions.length+batch.length>limit){batch.forEach(o=>mark(o,0));continue}
   additions.push(...batch);spent+=cost;balance=bal;income+=f.income;accepted=true;break;
  }
  if(!accepted)break;
 }
 return {additions,spent,balance,income};
}
let optPlan=null,optBudget=10000,optLimit=100,optGoal='value';
const optButton=document.createElement('button');optButton.textContent='Optimizer';$('tabs').append(optButton);
function optPanel(){
 const root=$('extra');root.replaceChildren();const h=document.createElement('h3');h.textContent='ОПТИМИЗАТОР БАЗЫ';root.append(h);
 const field=(label,value,min,max,change)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=label+' ';i.type='number';i.min=min;i.max=max;i.value=value;i.onchange=()=>{change(Math.max(min,Math.min(max,Math.floor(Number(i.value)||0))));optPlan=null;draw();const apply=root.querySelector('[data-opt-apply]');if(apply)apply.disabled=true};l.append(i);root.append(l)};
 field('Дополнительный бюджет $',optBudget,0,1e15,v=>optBudget=v);field('Макс. новых зданий',optLimit,1,300,v=>optLimit=v);
 const s=document.createElement('select');for(const [v,label] of [['value','Доход / стоимость'],['space','Доход / площадь'],['income','Доход одного завода']]){const o=document.createElement('option');o.value=v;o.textContent=label;s.append(o)}s.value=optGoal;s.onchange=()=>{optGoal=s.value;optPlan=null;optPanel();draw()};root.append(s);
 const button=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;root.append(b);return b};
 button('Рассчитать',()=>{optPlan={...optimizeBase(objects,optBudget,optLimit,optGoal),base:JSON.stringify(objects)};optPanel();draw()});
 note(root,'Приближённый подбор без удаления зданий. Только известные денежные цены, полная занятость, без бонусов. Не учитывает разблокировки и лимиты игры.');
 if(!optPlan)return;
 const p=optPlan,fmt=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2});
 metric(root,'Новые здания',p.additions.length);metric(root,'Расход','$'+fmt(p.spent));metric(root,'Доп. валовой доход / час','$'+fmt(p.income*3600));metric(root,'Баланс известных рабочих мест',p.balance);
 const counts={};for(const o of p.additions)counts[o.t]=(counts[o.t]||0)+1;for(const [t,n] of Object.entries(counts))metric(root,catalog[t].name,n);
 const apply=button('Применить',()=>{if(optPlan!==p||p.base!==JSON.stringify(objects)){optPlan=null;optPanel();draw();return}if(!p.additions.length)return;snapshot();objects.push(...p.additions);optPlan=null;selected.clear();stats()});apply.disabled=!p.additions.length;apply.dataset.optApply='1';
 button('Отмена предпросмотра',()=>{optPlan=null;optPanel();draw()});
}
optButton.onclick=()=>{for(const x of $('tabs').children)x.classList.toggle('active',x===optButton);$('statsPanel').hidden=true;$('extra').hidden=false;optPanel();draw()};
const optOldDraw=draw;draw=function(){optOldDraw();if(optButton.classList.contains('active')&&optPlan?.base===JSON.stringify(objects))for(const o of optPlan.additions)paint(o,.55)};
const optOldStats=stats;stats=function(){if(optPlan&&optPlan.base!==JSON.stringify(objects))optPlan=null;optOldStats();if(optButton.classList.contains('active'))optPanel()};
$('tabs').addEventListener('click',()=>{if(!optButton.classList.contains('active')){optPlan=null;draw()}});
