const gridReferenceURL='https://miniwargridplanner.netlify.app/';
const gridReferenceByName=new Map(gridReferenceRecords.map(record=>[record.name,record]));
const gridReferenceAliases=new Map([
 ['Gamma Ray Generator','Gamma Ray Accelerator'],
 ['Special Forces','Special Force'],
 ['Road Curve','Curved Asphalt Road'],
]);
const gridReferenceCatalogNames=new Set(catalog.map(building=>building.name));
let gridReferenceQuery='',gridReferenceUnmatched=false;

function gridReferenceText(ru,en){
 return language==='ru'?ru:en;
}

function gridReferenceSource(){
 const link=detailsNode('a','wikiLink','Mini War Grid Planner');
 link.href=gridReferenceURL;
 link.target='_blank';
 link.rel='noopener noreferrer';
 return link;
}

function gridReferenceFacts(record,building){
 const t=gridReferenceText;
 const stats=building?.stats;
 const value=(key,suffix='')=>record[key]===undefined?undefined:formatNumber(record[key])+suffix;
 const dimensions=record.width===undefined
  ?t('Не указаны (8 × 8 по умолчанию сайта).','Unspecified (site default: 8 × 8).')
  :record.width+' × '+record.height;
 const localSize=building?building.w+' × '+building.h:null;
 const local=(data)=>data===undefined?undefined:'RC16: '+data;
 const facts=[
  [t('Раздел источника','Source category'),tr(record.group)],
  [t('Размеры','Footprint'),dimensions,local(localSize===null?undefined:
   localSize+(building.provisionalFootprint?t(' (условный)',' (placeholder)'):''))],
  [t('Цена за деньги','Cash price'),record.cash===undefined?undefined:'$'+formatNumber(record.cash),local(stats?.Cost)],
  [t('Цена в самоцветах','Gem price'),value('gems',' Gems'),local(stats?.Cost)],
  [tr('Build Time'),record.buildTime,local(stats?.['Build Time'])],
  [t('Ресурс','Resource'),record.resource],
  [t('Выпуск за 10 с','Output per 10 s'),value('output'),local(stats?.Production)],
  [tr('Civilian Slots'),value('civilians'),local(stats?.['Civilian Slots'])],
  [t('Особые рабочие','Super workers'),value('superWorkers')],
  [t('Редкость','Rarity'),record.rarity===undefined?undefined:tr(record.rarity),local(building?tr(building.rarity):undefined)],
  [tr('Radius'),value('radius'),local(stats?.Radius)],
  [t('Скорость работников в расчёте источника','Worker speed used by the source calculator'),value('workerSpeed','%')],
  [t('Самоцветов в час','Gems per hour'),value('gemsPerHour')],
  [t('Примечание источника','Source note'),record.note],
 ];
 const list=detailsNode('dl','buildingStatList');
 for(const [label,external,ours] of facts){
  if(external===undefined)continue;
  const item=detailsNode('dd','',external);
  if(ours!==undefined)item.append(detailsNode('small','gridReferenceLocal',ours));
  list.append(detailsNode('dt','',label),item);
 }
 return list;
}

function gridReferenceForBuilding(building){
 const direct=gridReferenceByName.get(building.name);
 const record=direct??gridReferenceByName.get(gridReferenceAliases.get(building.name));
 if(!record)return null;
 const t=gridReferenceText;
 const section=detailsNode('details','gridReferenceCard');
 section.append(detailsNode('summary','','Mini War Grid Planner'));
 if(!direct) section.append(detailsNode('p','note',t('Возможное совпадение: ','Possible match: ')+record.name));
 section.append(
  detailsNode('p','note',t('Сторонние данные для сверки.','Third-party data for comparison.')),
  gridReferenceFacts(record,building),gridReferenceSource(),
 );
 return section;
}

function renderGridReference(){
 const t=gridReferenceText;
 const root=$('extra');
 const help=detailsNode('p','note',t(
  'Снимок от 12.12.2026. Сведения для сверки с игрой; записи справочника доступны только для просмотра.',
  'Snapshot from 2026-12-12. Reference entries are read-only and await in-game verification.',
 ));
 const controls=detailsNode('div','gridReferenceControls');
 const search=detailsNode('input','');
 search.type='search';
 search.placeholder=t('Поиск по названию или ресурсу','Search by name or resource');
 search.setAttribute('aria-label',search.placeholder);
 search.value=gridReferenceQuery;
 search.oninput=()=>{gridReferenceQuery=search.value;renderResults()};
 const filterLabel=detailsNode('label','');
 const filter=detailsNode('input','');
 filter.type='checkbox';
 filter.checked=gridReferenceUnmatched;
 filter.onchange=()=>{gridReferenceUnmatched=filter.checked;renderResults()};
 filterLabel.append(filter,detailsNode('span','',t('Без точного совпадения','Without an exact match')));
 const count=detailsNode('p','note');
 count.setAttribute('role','status');
 controls.append(search,filterLabel,count);
 const results=detailsNode('div','gridReferenceResults');
 root.replaceChildren(help,gridReferenceSource(),controls,results);

 function renderResults(){
  const words=gridReferenceQuery.trim().toLowerCase().split(/\s+/);
  const matches=gridReferenceRecords.filter(record=>{
   if(gridReferenceUnmatched&&gridReferenceCatalogNames.has(record.name))return false;
   const text=[record.name,record.resource,record.group].join(' ').toLowerCase();
   return words.every(word=>text.includes(word));
  });
  count.textContent=`${matches.length} / ${gridReferenceRecords.length}`;
  results.replaceChildren(...matches.map(record=>{
   const item=detailsNode('details','gridReferenceCard');
   item.append(detailsNode('summary','',record.name));
   item.addEventListener('toggle',()=>{
    if(item.open&&item.children.length===1)item.append(gridReferenceFacts(record));
   });
   return item;
  }));
  if(!matches.length)results.append(detailsNode('p','note',t('Ничего не найдено.','No matches.')));
 }
 renderResults();
}

addTab('Grid Planner',renderGridReference);
document.addEventListener('languagechange',()=>{
 if($('tabs').querySelector('.active')?.dataset.tabKey==='Grid Planner')renderGridReference();
});
