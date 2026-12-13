// Catalog information uses only existing source data.
const detailsPanel=$('buildingDetails');
function detailsNode(tag,cls,value){const el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=String(value);return el}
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

let detailsKey='',footprintCheckFeedback=null,footprintPreview=null;

function resetFootprintCheck(){
 if(footprintCheckFeedback){
  const {result,locate}=footprintCheckFeedback;
  result.textContent='';
  locate.hidden=true;
  locate.onclick=null;
 }
 const wasShown=footprintPreview!==null;
 footprintPreview=null;
 return wasShown;
}

function showFootprintConflict(check,buildingId,width,height){
 const object=check.object.t===buildingId?check.object:check.otherObject;
 const proposedWidth=object.r?height:width,proposedHeight=object.r?width:height;
 let cell=check.cell;
 if(check.reason==='bounds'){
  if(object.x+proposedWidth>W){
   cell={x:W,y:Math.min(H-1,object.y+Math.floor(proposedHeight/2))};
  }else{
   cell={x:Math.min(W-1,object.x+Math.floor(proposedWidth/2)),y:H};
  }
 }
 footprintPreview={
  x:object.x,y:object.y,
  width:proposedWidth,height:proposedHeight,cell,
 };
 ox=c.width/2-(cell.x+.5)*scale;
 oy=c.height/2-(cell.y+.5)*scale;
 draw();
}

const drawBeforeFootprintPreview=draw;
draw=function(){
 drawBeforeFootprintPreview();
 if(!footprintPreview)return;
 const {x,y,width,height,cell}=footprintPreview;
 g.save();
 g.strokeStyle='#ff6767';
 g.lineWidth=2;
 g.setLineDash([6,3]);
 g.strokeRect(ox+x*scale,oy+y*scale,width*scale,height*scale);
 if(cell){
  const x=ox+cell.x*scale,y=oy+cell.y*scale;
  g.setLineDash([]);
  g.fillStyle='#ff676766';
  g.fillRect(x,y,scale,scale);
  g.strokeRect(x,y,scale,scale);
 }
 g.restore();
};

function renderFootprintCheck(buildingId,ru){
 const building=catalog[buildingId], section=detailsNode('details','footprintCheck');
 section.append(detailsNode('summary','',ru?'Проверить размер на схеме':'Check footprint on the layout'));
 const form=detailsNode('form','footprintCheckForm');
 const inputs=[];
 for(const [caption,value,max] of [
  [ru?'Ширина, клеток':'Width, cells',building.w,W],
  [ru?'Высота, клеток':'Height, cells',building.h,H],
 ]){
  const label=detailsNode('label','',caption);
  const input=detailsNode('input','');
  input.type='number';input.min=1;input.max=max;input.step=1;input.required=true;input.value=value;
  label.append(input);form.append(label);inputs.push(input);
 }
 const submit=detailsNode('button','',ru?'Проверить':'Check');
 submit.type='submit';form.append(submit);
 const result=detailsNode('p','note');
 result.setAttribute('role','status');
 const locate=detailsNode('button','',ru?'Показать на карте':'Show on map');
 locate.type='button';locate.hidden=true;
 footprintCheckFeedback={result,locate};
 form.oninput=()=>{if(resetFootprintCheck())draw()};
 form.onsubmit=event=>{
  event.preventDefault();
  if(resetFootprintCheck())draw();
  const [width,height]=inputs.map(input=>input.valueAsNumber);
  if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||width>W||height<1||height>H){
   result.textContent=ru?'Укажите целые размеры в пределах карты.':'Enter whole-cell dimensions within the map.';
   return;
  }
  const check=checkFootprintChange(objects,buildingId,width,height);
  if(!check.instances){
   result.textContent=ru?'На схеме пока нет этой постройки.':'This building is not on the layout yet.';
  }else if(check.status==='compatible'){
   result.textContent=ru?`Размер подходит. Проверено экземпляров: ${check.instances}.`
    :`The footprint fits. Buildings checked: ${check.instances}.`;
  }else if(check.reason==='bounds'){
   const {x,y}=check.object;
   result.textContent=ru?`Постройка в точке X ${x}, Y ${y} выйдет за карту.`
    :`The building at X ${x}, Y ${y} would extend beyond the map.`;
  }else{
   const {x,y}=check.cell, first=catalog[check.otherObject.t].name, second=catalog[check.object.t].name;
   result.textContent=ru?`Пересечение в клетке X ${x}, Y ${y}: ${first} и ${second}.`
    :`Overlap at X ${x}, Y ${y}: ${first} and ${second}.`;
  }
  if(check.status==='would-reject'){
   locate.hidden=false;
   locate.onclick=()=>showFootprintConflict(check,buildingId,width,height);
  }
 };
 section.append(form,result,locate);
 return section;
}
function renderBuildingDetails(){
 const chosen=type!==null?[type]:[...selected].map(o=>o.t);
 const unique=[...new Set(chosen)];
 const key=language+':'+unique.join(',')+':'+chosen.length;
 if(key===detailsKey)return;
 detailsKey=key;
 if(resetFootprintCheck())draw();
 footprintCheckFeedback=null;
 detailsPanel.replaceChildren();detailsPanel.hidden=!unique.length;
 if(!unique.length)return;
 const ru=language==='ru';
 if(unique.length>1){detailsPanel.append(detailsNode('p','note',ru?'Выбрано разных типов: '+unique.length:'Selected building types: '+unique.length));return}
 const t=catalog[unique[0]];if(!t)return;
 const top=detailsNode('div','buildingDetailTop');
 const mark=createBuildingMark(t,'buildingDetailMark');
 if(mark)top.append(mark);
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
 const status=footprintStatus(t);
 if(status==='missing')detailsPanel.append(detailsNode('p','note',ru
  ?'В архиве Wiki размер не указан. Для редактора используется размер из старых версий.'
  :'The Wiki snapshot has no dimensions. The editor uses the footprint from earlier versions.'));
 if(t.name==='Clone Facility')detailsPanel.append(cloneFacilityObservation(ru));
 if(status!=='listed'||t.name==='Clone Facility')detailsPanel.append(renderFootprintCheck(unique[0],ru));

 if(chosen.length>1)detailsPanel.append(detailsNode('p','note',(ru?'Выбрано: ':'Selected: ')+chosen.length));
 const list=detailsNode('dl','buildingStatList');
 for(const [k,v] of Object.entries(t.stats||{})){if(k==='Size'||v===null||v==='')continue;list.append(detailsNode('dt','',tr(k)),detailsNode('dd','',v))}
 if(list.children.length)detailsPanel.append(list);else detailsPanel.append(detailsNode('p','note',ru?'Характеристики отсутствуют':'No statistics available'));
 const external=gridReferenceForBuilding(t);
 if(external)detailsPanel.append(external);
 const link=detailsNode('a','wikiLink','Wiki / '+t.name);
 link.href='https://mini-war-roblox.fandom.com/wiki/'+encodeURIComponent(t.name.replace(/ /g,'_'));
 link.target='_blank';link.rel='noopener';detailsPanel.append(link);
 detailsPanel.append(detailsNode('p','note',ru?'Характеристики из архива Wiki.':'Statistics from the bundled Wiki snapshot.'));
}
const detailsOldStats=stats;
stats=function(){resetFootprintCheck();detailsOldStats();renderBuildingDetails()};
renderBuildingDetails();
document.addEventListener('languagechange',renderBuildingDetails);
