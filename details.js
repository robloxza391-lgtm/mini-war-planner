// Catalog information uses only existing source data.
const detailsPanel=$('buildingDetails');
const detailsLabels={Cost:'Стоимость','Build Time':'Время строительства','Military Slots':'Военные слоты','Civilian Slots':'Гражданские слоты','Units Per Spawn':'Юнитов за спавн','Spawn Time':'Время спавна',Strength:'Сила',Production:'Производство','Grow Time':'Время роста','Resources Per Grow':'Ресурсов за цикл',Capacity:'Вместимость','Shield Radius':'Радиус щита',Radius:'Радиус'};
function detailsNode(tag,cls,value){const el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=String(value);return el}
// Source-footprint disagreements from data-report.json. No automatic dimension overrides.
const reportedSizeConflicts={"Air Base":[[17,13],[10,10]],"Clone Facility":[[12,12],[10,10]]};
let detailsKey='';
function renderBuildingDetails(){
 const chosen=type!==null?[type]:[...selected].map(o=>o.t);
 const unique=[...new Set(chosen)];
 const key=language+':'+unique.join(',')+':'+chosen.length;
 if(key===detailsKey)return;detailsKey=key;
 detailsPanel.replaceChildren();detailsPanel.hidden=!unique.length;
 if(!unique.length)return;
 const ru=language==='ru';detailsPanel.dataset.noTranslate='';
 if(unique.length>1){detailsPanel.append(detailsNode('p','note',ru?'Выбрано разных типов: '+unique.length:'Selected building types: '+unique.length));return}
 const t=catalog[unique[0]];if(!t)return;
 const top=detailsNode('div','buildingDetailTop');
 if(t.img){const img=detailsNode('img','buildingDetailImage');img.src=t.img;img.alt=t.name;img.style.background=t.color;img.onerror=()=>img.remove();top.append(img)}
 const labels=detailsNode('div','buildingDetailLabels');labels.append(detailsNode('strong','',t.name));const rarity=detailsNode('span','buildingRarity',t.rarity);rarity.style.borderColor=t.color;labels.append(rarity,detailsNode('small','',t.category));top.append(labels);detailsPanel.append(top);
 const dimsRow=detailsNode('div','buildingDimensions');dimsRow.append(detailsNode('span','',t.w+' × '+t.h),detailsNode('span','',t.w*t.h+(ru?' кл.²':' cells²')));detailsPanel.append(dimsRow);
 if(t.provisionalFootprint)detailsPanel.append(detailsNode('p','note auditWarning',ru?'Условный размер 4 × 4 для планирования; не измерен в игре. Радиус приблизительный, бонусы не суммируются автоматически.':'Placeholder 4 × 4 planning footprint; not measured in game. Radius approximate; bonuses not applied automatically.'));
 if(t.source)detailsPanel.append(detailsNode('p','note',(ru?'Источник записи: ':'Record source: ')+t.source));
 const sizeConflict=reportedSizeConflicts[t.name];
 if(sizeConflict){
  const sizes=sizeConflict.map(pair=>pair.join(' × ')).join(' / ');
  const warning=detailsNode('p','note auditWarning',(ru?'Расхождение размеров в исходных данных: ':'Conflicting source dimensions: ')+sizes+(ru?'. В редакторе используется ':'; editor uses ')+t.w+' × '+t.h+(ru?'. Требуется проверка в игре.':'. In-game validation required.'));
  warning.setAttribute('role','status');detailsPanel.append(warning);
 }

 if(chosen.length>1)detailsPanel.append(detailsNode('p','note',(ru?'Выбрано: ':'Selected: ')+chosen.length));
 const list=detailsNode('dl','buildingStatList');
 for(const [k,v] of Object.entries(t.stats||{})){if(k==='Size'||v===null||v==='')continue;list.append(detailsNode('dt','',ru?(detailsLabels[k]||k):k),detailsNode('dd','',v))}
 if(list.children.length)detailsPanel.append(list);else detailsPanel.append(detailsNode('p','note',ru?'Характеристики отсутствуют':'No statistics available'));
 detailsPanel.append(detailsNode('p','note',ru?'Данные каталога; точность в игре не подтверждена.':'Catalog data; in-game accuracy not verified.'));
}
const detailsOldStats=stats;stats=function(){detailsOldStats();renderBuildingDetails()};
const detailsOldMode=setMode;setMode=function(v){detailsOldMode(v);renderBuildingDetails()};
renderBuildingDetails();
