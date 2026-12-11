const pendingCatalog=[];
const pendingRoot=$('missingCatalogRows');
$('missingCatalog').hidden=!pendingCatalog.length;
for(const t of pendingCatalog){const d=document.createElement('details'),s=document.createElement('summary');localize(s,()=>t.name+' · '+tr(t.rarity));d.append(s);const p=document.createElement('p');p.className='note';localize(p,()=>language==='ru'?'Справочная запись. Размер требует проверки.':'Reference entry. Footprint requires validation.');d.append(p);const source=document.createElement('p');source.className='note';localize(source,()=>(language==='ru'?'Источник: ':'Source: ')+t.source);d.append(source);for(const [k,v] of Object.entries(t.stats)){const row=document.createElement('div');localize(row,()=>tr(k)+': '+v);d.append(row)}pendingRoot.append(d)}
