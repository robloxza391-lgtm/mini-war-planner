// Geometric preview only: target centers, not verified game eligibility or stacking.
function statueCoverage(source,targets){
 const t=catalog[source.t];if(t.category!=='Statues')return [];
 const radius=radiusOf(t,'Radius');if(!radius)return [];
 const [w,h]=dims(source),cx=source.x+w/2,cy=source.y+h/2;
 return targets.filter(o=>{if(o===source||catalog[o.t].category==='Statues')return false;const [a,b]=dims(o);return (o.x+a/2-cx)**2+(o.y+b/2-cy)**2<=radius**2});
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
 const sources=objects.filter(o=>catalog[o.t].category==='Statues');metric(root,ru?'Статуи':'Statues',sources.length);
 for(const o of sources){const t=catalog[o.t],r=radiusOf(t,'Radius'),d=document.createElement('details'),s=document.createElement('summary');s.textContent=t.name+' ('+o.x+', '+o.y+')';d.append(s);metric(d,ru?'Радиус':'Radius',r??'—');metric(d,ru?'Постройки в зоне':'Buildings in zone',r?statueCoverage(o,objects).length:'—');for(const target of statueCoverage(o,objects))metric(d,catalog[target.t].name,target.x+', '+target.y);root.append(d)}
}
statueTab.onclick=()=>{for(const b of $('tabs').children)b.classList.toggle('active',b===statueTab);$('statsPanel').hidden=true;$('extra').hidden=false;statuePanel();draw()};
const statueStats=stats;stats=function(){statueStats();if(statueTab.classList.contains('active'))statuePanel()};
