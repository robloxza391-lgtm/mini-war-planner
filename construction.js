// Pure geometry helpers, also exercised by regression tests.
function groupFits(next,others){
 const overlap=(a,b)=>{const [w,h]=dims(a),[bw,bh]=dims(b);return a.x<b.x+bw&&a.x+w>b.x&&a.y<b.y+bh&&a.y+h>b.y};
 return next.every((o,i)=>{const [w,h]=dims(o);return Number.isInteger(o.x)&&Number.isInteger(o.y)&&o.x>=0&&o.y>=0&&o.x+w<=W&&o.y+h<=H&&!others.some(a=>overlap(o,a))&&!next.slice(0,i).some(a=>overlap(o,a))});
}
function shiftedGroup(group,dx,dy){return group.map(o=>({...o,x:o.x+dx,y:o.y+dy}))}
function alignedGroup(group,edge){
 if(!group.length)return [];
 const left=Math.min(...group.map(o=>o.x)),top=Math.min(...group.map(o=>o.y)),right=Math.max(...group.map(o=>o.x+dims(o)[0])),bottom=Math.max(...group.map(o=>o.y+dims(o)[1]));
 return group.map(o=>({...o,x:edge==='left'?left:edge==='right'?right-dims(o)[0]:o.x,y:edge==='top'?top:edge==='bottom'?bottom-dims(o)[1]:o.y}));
}
// UI
const constructionRoot=$('constructionTools');
const constructionMessage=document.createElement('p');constructionMessage.className='note';constructionMessage.setAttribute('role','status');
function constructionNotice(ru,en){localize(constructionMessage,()=>language==='ru'?ru:en)}
function applyGroup(next,duplicate=false){
 const group=[...selected];if(!group.length||type!==null)return false;
 const others=duplicate?objects:objects.filter(o=>!selected.has(o));
 if(!groupFits(next,others)){constructionNotice('Нет места или пересечение зданий.','Blocked by map edge or another building.');return false}
 if(!duplicate&&next.every((o,i)=>o.x===group[i].x&&o.y===group[i].y))return false;
 snapshot();
 if(duplicate){objects.push(...next);selected=new Set(next)}else group.forEach((o,i)=>Object.assign(o,next[i]));
 constructionNotice('Готово.','Done.');stats();return true;
}
function nudgeGroup(dx,dy){return applyGroup(shiftedGroup([...selected],dx,dy))}
function alignSelection(edge){return applyGroup(alignedGroup([...selected],edge))}
function duplicateGroup(){
 const group=[...selected];if(!group.length||type!==null)return;
 for(let d=1;d<Math.max(W,H);d++)for(const [dx,dy] of [[d,0],[0,d],[-d,0],[0,-d]]){
 const next=shiftedGroup(group,dx,dy);if(groupFits(next,objects)){applyGroup(next,true);return}}
 constructionNotice('Нет свободного места по сторонам.','No free space in cardinal directions.');
}
$('copy').onclick=duplicateGroup;
const constructionButtons=[];
for(const [label,action] of [['← Align L',()=>alignSelection('left')],['Align R →',()=>alignSelection('right')],['↑ Align T',()=>alignSelection('top')],['Align B ↓',()=>alignSelection('bottom')],['← Move',()=>nudgeGroup(-1,0)],['Move →',()=>nudgeGroup(1,0)],['↑ Move',()=>nudgeGroup(0,-1)],['Move ↓',()=>nudgeGroup(0,1)],['Duplicate',duplicateGroup]]){
 const b=document.createElement('button');localize(b,label);b.onclick=action;constructionButtons.push(b);constructionRoot.append(b);
}
constructionRoot.append(constructionMessage);
const constructionOldStats=stats;stats=function(){constructionOldStats();for(const b of constructionButtons)b.disabled=!selected.size||type!==null};
const constructionOldKey=document.onkeydown;document.onkeydown=e=>{
 if(e.target.matches('input,textarea,select,[contenteditable=true]'))return;
 const arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
 if(selected.size&&type===null&&arrows[e.key]&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();const [x,y]=arrows[e.key],step=e.shiftKey?5:1;nudgeGroup(x*step,y*step);return}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='d'&&selected.size&&type===null){e.preventDefault();duplicateGroup();return}
 constructionOldKey(e);
};
stats();
