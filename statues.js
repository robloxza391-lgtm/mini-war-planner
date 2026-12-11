// Geometric preview only: target centers, not verified game eligibility or stacking.
function statueCoverage(source,targets){
 const t=catalog[source.t];if(t.category!=='Statues')return [];
 const radius=radiusOf(t,'Radius');if(!radius)return [];
 const [w,h]=dims(source),cx=source.x+w/2,cy=source.y+h/2;
 return targets.filter(o=>{if(o===source||catalog[o.t].category==='Statues')return false;const [a,b]=dims(o);return (o.x+a/2-cx)**2+(o.y+b/2-cy)**2<=radius**2});
}
// Source values are kept separate; no implicit eligibility or stacking.
function statueEffectRows(t){
 return Object.entries(t.stats||{}).filter(([k,v])=>k==='Effect'||/Boost|Mutation Chance/.test(k)).map(([label,value])=>({label,value}));
}
function statueScenario(base,percent){
 if(!Number.isFinite(base)||base<0||!Number.isFinite(percent)||percent<0)return null;
 const result=base*(1+percent/100);return Number.isFinite(result)?result:null;
}
// UI
const statueDraw=draw;
draw=function(){statueDraw();if(ringMode==='off')return;
 const sources=ringMode==='all'?objects:[...selected];
 const covered=new Set(sources.flatMap(o=>statueCoverage(o,objects)));
 g.save();g.beginPath();g.rect(ox,oy,W*scale,H*scale);g.clip();g.strokeStyle='#f6d365';g.lineWidth=2;
 for(const o of covered){const [w,h]=dims(o);g.strokeRect(ox+o.x*scale,oy+o.y*scale,w*scale,h*scale)}
 g.restore();
};
const statueTab=document.createElement('button');statueTab.textContent='Coverage';statueTab.dataset.noTranslate='';$('tabs').append(statueTab);
function statuePanel(){const root=$('extra');root.replaceChildren();const ru=language==='ru';note(root,ru?'Геометрический предпросмотр: центры построек в радиусе. Не подтверждает действие бонуса; масштаб условный.':'Geometric preview: building centers inside radius. Not proof of bonus eligibility; scale approximate.');
 const sources=objects.filter(o=>catalog[o.t].category==='Statues');
 const calculator=document.createElement('details'),heading=document.createElement('summary');heading.textContent=ru?'Калькулятор одного бонуса (условно)':'Single bonus calculator (hypothetical)';calculator.append(heading);
 const fields=[];
 for(const label of (ru?['Исходное значение','Бонус, %']:['Base value','Bonus, %'])){const l=document.createElement('label'),i=document.createElement('input');i.type='number';i.min='0';i.step='any';l.textContent=label+' ';l.append(i);calculator.append(l);fields.push(i)}
 const output=document.createElement('p');output.setAttribute('aria-live','polite');calculator.append(output);
 const update=()=>{const v=fields.every(i=>i.value!=='')?statueScenario(...fields.map(i=>i.valueAsNumber)):null;output.textContent=v===null?'—':(ru?'Условный результат: ':'Hypothetical result: ')+v.toLocaleString(undefined,{maximumFractionDigits:4})};
 fields.forEach(i=>i.oninput=update);update();note(calculator,ru?'Формула: исходное × (1 + бонус / 100). Не применяется к экономике, армии или шансу мутации автоматически.':'Formula: base × (1 + bonus / 100). Not applied automatically to economy, military or mutation chance.');root.append(calculator);
 metric(root,ru?'Статуи':'Statues',sources.length);
 for(const o of sources){const t=catalog[o.t],r=radiusOf(t,'Radius'),d=document.createElement('details'),s=document.createElement('summary');s.textContent=t.name+' ('+o.x+', '+o.y+')';d.append(s);metric(d,ru?'Радиус':'Radius',r??'—');for(const effect of statueEffectRows(t))metric(d,effect.label,effect.value);metric(d,ru?'Постройки в зоне':'Buildings in zone',r?statueCoverage(o,objects).length:'—');for(const target of statueCoverage(o,objects))metric(d,catalog[target.t].name,target.x+', '+target.y);root.append(d)}
}
statueTab.onclick=()=>{for(const b of $('tabs').children)b.classList.toggle('active',b===statueTab);$('statsPanel').hidden=true;$('extra').hidden=false;statuePanel();draw()};
const statueStats=stats;stats=function(){statueStats();if(statueTab.classList.contains('active'))statuePanel()};
