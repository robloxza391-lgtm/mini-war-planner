// Catalog information uses only existing source data.
const detailsPanel=$('buildingDetails');
function detailsNode(tag,cls,value){const el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=String(value);return el}
// Source-footprint disagreements from data-report.json. No automatic dimension overrides.
const reportedSizeConflicts={"Air Base":[[17,13],[10,10]]};
function snapshotFootprintDifference(building){
 if(building.provisionalFootprint||Object.hasOwn(reportedSizeConflicts,building.name))return null;
 const match=building.stats?.Size?.match(/^(\d+(?:\.\d+)?)\s*[x×]\s*(\d+(?:\.\d+)?)(?:\s+studs)?$/i);
 if(!match)return null;
 const [width,height]=match.slice(1).map(Number);
 return width===building.w&&height===building.h?null:[width,height];
}

function cloneFacilityObservation(ru){
 const section=detailsNode('details','auditWarning');
 section.append(detailsNode('summary','',ru?'Наблюдение в игре':'In-game observation'));
 section.append(detailsNode('p','note',ru
  ?'Размер 10 × 10 измерен по сетке размещения. Данные ниже взяты с карточки на одном игровом скриншоте.'
  :'The 10 × 10 footprint was measured on the placement grid. The values below come from one in-game card screenshot.'));
 const comparison=detailsNode('dl','buildingStatList');
 for(const [label,value] of [
  [ru?'Цена на скриншоте':'Price shown','$100,000,000'],
  [ru?'Показатель на рабочего':'Per-worker display','×70'],
  [ru?'Цикл производства':'Production interval',ru?'10 с':'10 s'],
  [ru?'Ресурс в этом примере':'Resource in this example',ru?'Нефть':'Oil'],
 ])comparison.append(detailsNode('dt','',label),detailsNode('dd','',value));
 section.append(comparison,detailsNode('p','note',ru
  ?'В архиве Wiki указаны 950 самоцветов и +27,5% на рабочего. Цену и единицы показателя ×70 ещё нужно сверить. Скриншот используется для справки.'
  :'The Wiki snapshot lists 950 Gems and +27.5% per worker. The price and the units of ×70 need verification. The screenshot values are for reference.'));
 return section;
}

let detailsKey='';
function renderBuildingDetails(){
 const chosen=type!==null?[type]:[...selected].map(o=>o.t);
 const unique=[...new Set(chosen)];
 const key=language+':'+unique.join(',')+':'+chosen.length;
 if(key===detailsKey)return;detailsKey=key;
 detailsPanel.replaceChildren();detailsPanel.hidden=!unique.length;
 if(!unique.length)return;
 const ru=language==='ru';
 if(unique.length>1){detailsPanel.append(detailsNode('p','note',ru?'Выбрано разных типов: '+unique.length:'Selected building types: '+unique.length));return}
 const t=catalog[unique[0]];if(!t)return;
 const top=detailsNode('div','buildingDetailTop');
 const mark=detailsNode('div','buildingDetailMark buildingMark',buildingInitials(t.name));
 mark.style.borderColor=t.color;
 mark.setAttribute('aria-hidden','true');
 top.append(mark);
 const labels=detailsNode('div','buildingDetailLabels');labels.append(detailsNode('strong','',t.name));const rarity=detailsNode('span','buildingRarity',tr(t.rarity));rarity.style.borderColor=t.color;labels.append(rarity,detailsNode('small','',tr(t.category)));top.append(labels);detailsPanel.append(top);
 const dimsRow=detailsNode('div','buildingDimensions');dimsRow.append(detailsNode('span','',t.w+' × '+t.h),detailsNode('span','',t.w*t.h+(ru?' кл.²':' cells²')));detailsPanel.append(dimsRow);
 if(t.provisionalFootprint)detailsPanel.append(detailsNode('p','note auditWarning',ru?'Условный размер 4 × 4 для планирования; не измерен в игре. Радиусы и эффекты не подтверждены.':'Placeholder 4 × 4 planning footprint; not measured in game. Radii and effects are unverified.'));
 if(t.source)detailsPanel.append(detailsNode('p','note',(ru?'Источник записи: ':'Record source: ')+t.source));
 const sizeConflict=reportedSizeConflicts[t.name];
 if(sizeConflict){
  const sizes=sizeConflict.map(pair=>pair.join(' × ')).join(' / ');
  const warning=detailsNode('p','note auditWarning',(ru?'Расхождение размеров в исходных данных: ':'Conflicting source dimensions: ')+sizes+(ru?'. В редакторе используется ':'; editor uses ')+t.w+' × '+t.h+(ru?'. Требуется проверка в игре.':'. In-game validation required.'));
  warning.setAttribute('role','status');detailsPanel.append(warning);
 }

 const snapshotSize=snapshotFootprintDifference(t);
 if(snapshotSize){
  const showSize=pair=>pair.map(value=>formatNumber(value)).join(' × ');
  const editor=showSize([t.w,t.h]), wiki=showSize(snapshotSize);
  detailsPanel.append(detailsNode('p','note auditWarning',ru
   ?`Сетка редактора: ${editor}. Размер в архиве Wiki: ${wiki}. Границы размещения ещё предстоит проверить в игре.`
   :`Editor grid: ${editor}. Wiki snapshot size: ${wiki}. In-game placement bounds still need measurement.`));
 }
 if(t.name==='Clone Facility')detailsPanel.append(cloneFacilityObservation(ru));

 if(chosen.length>1)detailsPanel.append(detailsNode('p','note',(ru?'Выбрано: ':'Selected: ')+chosen.length));
 const list=detailsNode('dl','buildingStatList');
 for(const [k,v] of Object.entries(t.stats||{})){if(k==='Size'||v===null||v==='')continue;list.append(detailsNode('dt','',tr(k)),detailsNode('dd','',v))}
 if(list.children.length)detailsPanel.append(list);else detailsPanel.append(detailsNode('p','note',ru?'Характеристики отсутствуют':'No statistics available'));
 const link=detailsNode('a','wikiLink','Wiki / '+t.name);
 link.href='https://mini-war-roblox.fandom.com/wiki/'+encodeURIComponent(t.name.replace(/ /g,'_'));
 link.target='_blank';link.rel='noopener';detailsPanel.append(link);
 detailsPanel.append(detailsNode('p','note',ru?'Характеристики из архива Wiki.':'Statistics from the bundled Wiki snapshot.'));
}
const detailsOldStats=stats;stats=function(){detailsOldStats();renderBuildingDetails()};
renderBuildingDetails();
document.addEventListener('languagechange',renderBuildingDetails);
