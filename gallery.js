// Local gallery; templates use the existing catalog IDs and editor validation.
const galleryButton=document.createElement('button');galleryButton.textContent='Gallery';$('tabs').append(galleryButton);
let gallerySaved=[];try{const a=JSON.parse(localStorage.getItem('mwGallery')||'[]');if(Array.isArray(a))gallerySaved=a.filter(x=>x&&typeof x.name==='string'&&Array.isArray(x.objects))}catch(e){}
function galleryPreset(name,kind,budget){
 let a=kind==='military'?[]:optimizeBase([],budget,kind==='balanced'?18:40,'value').additions;
 if(kind!=='economy'){
 const ids=['Barracks','Border Tower','Vehicle Base','Sniper Tower'].map(n=>catalog.findIndex(t=>t.name===n)).filter(i=>i>=0);
 for(let k=0;k<12;k++){const t=ids[k%ids.length];if(t===undefined)break;const [w,h]=dims({t,r:false});let found=false;for(let y=H-h;y>=0&&!found;y--)for(let x=W-w;x>=0;x--){if(a.every(o=>{const [aw,ah]=dims(o);return x+w<=o.x||o.x+aw<=x||y+h<=o.y||o.y+ah<=y})){a.push({t,x,y,r:false});found=true;break}}}
 }
 return {name,objects:a};
}
function galleryPersist(next){try{localStorage.setItem('mwGallery',JSON.stringify(next));gallerySaved=next;return true}catch(e){alert('Не удалось сохранить шаблоны');return false}}
let galleryPresetCache=null,galleryPriceKey='';
function galleryPanel(){
 const root=$('extra');root.replaceChildren();const h=document.createElement('h3');h.textContent='ГАЛЕРЕЯ БАЗ';root.append(h);
 note(root,'Готовые схемы — примеры, не проверенные игровые стратегии. Собственные шаблоны хранятся только в этом браузере.');
 const input=document.createElement('input');input.placeholder='Название своей базы';input.maxLength=80;root.append(input);
 const save=document.createElement('button');save.textContent='Сохранить текущую базу';save.onclick=()=>{const name=input.value.trim();if(!name){alert('Введите название');return}if(galleryPersist([...gallerySaved,{name,objects:clone(objects)}]))galleryPanel()};root.append(save);
 const priceKey=JSON.stringify(econPrices);if(!galleryPresetCache||galleryPriceKey!==priceKey){galleryPriceKey=priceKey;galleryPresetCache=[galleryPreset('Стартовая экономика','economy',5000),galleryPreset('Развитая экономика','economy',1000000),galleryPreset('Военная база','military',0),galleryPreset('Сбалансированная база','balanced',50000)];}const presets=galleryPresetCache;
 function card(p,index){
 const d=document.createElement('div');d.style.cssText='border:1px solid #42536b;padding:8px;margin:8px 0;border-radius:6px';const title=document.createElement('b');title.textContent=p.name;if(index!==undefined)title.dataset.noTranslate='1';d.append(title);
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.style.cssText='display:block;width:100%;height:auto;margin:8px 0;background:#172437';const ctx=cv.getContext('2d');
 for(const o of p.objects){if(!o||!catalog[o.t]||!Number.isInteger(o.x)||!Number.isInteger(o.y))continue;ctx.fillStyle=catalog[o.t].color;ctx.fillRect(o.x,o.y,...dims(o))}d.append(cv);
 metric(d,'Постройки',p.objects.length);
 const loadButton=document.createElement('button');loadButton.textContent='Загрузить';loadButton.onclick=()=>{if(objects.length&&!confirm('Заменить текущую базу? Можно отменить через Undo.'))return;try{load({objects:clone(p.objects)});setMode('select');$('hint').textContent='Шаблон загружен'}catch(e){alert('Шаблон содержит неверные данные')}};d.append(loadButton);
 if(index!==undefined){const del=document.createElement('button');del.textContent='Удалить шаблон';del.onclick=()=>{if(confirm('Удалить сохранённый шаблон?')&&galleryPersist(gallerySaved.filter((_,i)=>i!==index)))galleryPanel()};d.append(del)}
 root.append(d);
 }
 presets.forEach(p=>card(p));const sub=document.createElement('h3');sub.textContent='МОИ БАЗЫ';root.append(sub);gallerySaved.forEach((p,i)=>card(p,i));
}
galleryButton.onclick=()=>{for(const x of $('tabs').children)x.classList.toggle('active',x===galleryButton);$('statsPanel').hidden=true;$('extra').hidden=false;galleryPanel();draw()};
