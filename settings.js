// Preferences are independent of saved bases.
function normalizePreferences(raw){
 const r=raw&&typeof raw==='object'?raw:{};
 return {density:['compact','normal','large'].includes(r.density)?r.density:'normal',left:r.left!==false,right:r.right!==false,grid:r.grid!==false,minimap:r.minimap!==false,mapSize:['small','normal','large'].includes(r.mapSize)?r.mapSize:'normal',mapSide:r.mapSide==='left'?'left':'right'};
}
// UI
let preferences=normalizePreferences(null);
try{preferences=normalizePreferences(JSON.parse(localStorage.getItem('mwPreferences')))}catch{}
const prefPanel=$('settingsPanel'),prefToggle=$('settingsToggle'),prefControls={};prefToggle.dataset.noTranslate='';
const prefDefinitions=[
 ['density','Размер интерфейса','Interface size',[['compact','Компактный','Compact'],['normal','Обычный','Normal'],['large','Крупный','Large']]],
 ['left','Каталог','Catalog'],['right','Статистика','Statistics'],['grid','Сетка','Grid'],['minimap','Мини-карта','Minimap'],
 ['mapSize','Размер мини-карты','Minimap size',[['small','Маленький','Small'],['normal','Обычный','Normal'],['large','Большой','Large']]],
 ['mapSide','Положение мини-карты','Minimap position',[['left','Слева','Left'],['right','Справа','Right']]]
];
function savePreferences(){try{localStorage.setItem('mwPreferences',JSON.stringify(preferences))}catch{}}
function syncPreferences(){
 const mini=document.querySelector('.mini');
 document.body.dataset.density=preferences.density;document.body.dataset.mapSize=preferences.mapSize;document.body.dataset.mapSide=preferences.mapSide;
 document.body.classList.toggle('hideCatalog',!preferences.left);document.body.classList.toggle('hideStats',!preferences.right);
 grid=preferences.grid;mini.hidden=!preferences.minimap;
 $('grid').classList.toggle('active',grid);$('mapToggle').classList.toggle('active',!mini.hidden);
 for(const [key,control] of Object.entries(prefControls)){if(control.type==='checkbox')control.checked=preferences[key];else control.value=preferences[key]}
 draw();
}
function renderPreferences(){
 prefPanel.replaceChildren();const ru=language==='ru';prefToggle.textContent=ru?'⚙ Настройки':'⚙ Settings';
 for(const [key,rus,eng,options] of prefDefinitions){
 const label=document.createElement('label'),caption=document.createElement('span');caption.textContent=ru?rus:eng;label.append(caption);
 const control=document.createElement(options?'select':'input');if(options){for(const [value,r,e] of options){const opt=document.createElement('option');opt.value=value;opt.textContent=ru?r:e;control.append(opt)}}else control.type='checkbox';
 control.onchange=()=>{preferences[key]=options?control.value:control.checked;syncPreferences();savePreferences()};prefControls[key]=control;label.append(control);prefPanel.append(label);
 }
 const reset=document.createElement('button');reset.textContent=ru?'Сбросить настройки':'Reset settings';reset.onclick=()=>{preferences=normalizePreferences(null);syncPreferences();savePreferences()};prefPanel.append(reset);syncPreferences();
}
prefToggle.onclick=()=>{prefPanel.hidden=!prefPanel.hidden;prefToggle.setAttribute('aria-expanded',String(!prefPanel.hidden));prefToggle.classList.toggle('active',!prefPanel.hidden)};
const prefGrid=$('grid').onclick;$('grid').onclick=()=>{prefGrid();preferences.grid=grid;syncPreferences();savePreferences()};
const prefMap=$('mapToggle').onclick;$('mapToggle').onclick=()=>{prefMap();preferences.minimap=!document.querySelector('.mini').hidden;syncPreferences();savePreferences()};
const prefLang=$('lang').onclick;$('lang').onclick=()=>{prefLang();renderPreferences()};
renderPreferences();
