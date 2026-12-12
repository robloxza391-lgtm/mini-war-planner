const W=160,H=128;

function dims(object,records=catalog){
 const {w,h}=records[object.t];
 return object.r?[h,w]:[w,h];
}

// Normalize into a separate array before the editor applies a layout.
function validateLayout(data,records=catalog){
 if(!data||!Array.isArray(data.objects)||data.objects.length>W*H)throw Error('format');
 if(Object.hasOwn(data,'version')&&data.version!==2)throw Error('version');
 const occupied=new Uint16Array(W*H),next=[];
 for(const [objectIndex,o] of data.objects.entries()){
  if(!o||!Number.isInteger(o.t)||!records[o.t]||!Number.isInteger(o.x)||!Number.isInteger(o.y)||typeof o.r!=='boolean'){
   throw Object.assign(Error('invalid'),{objectIndex});
  }
  const [w,h]=dims(o,records);
  if(o.x<0||o.y<0||o.x+w>W||o.y+h>H){
   throw Object.assign(Error('bounds'),{objectIndex});
  }
  for(let y=o.y;y<o.y+h;y++)for(let x=o.x;x<o.x+w;x++){
   const cell=y*W+x;
   if(occupied[cell]){
    throw Object.assign(Error('overlap'),{objectIndex,otherIndex:occupied[cell]-1,cell:{x,y}});
   }
   occupied[cell]=objectIndex+1;
  }
  next.push({t:o.t,x:o.x,y:o.y,r:o.r});
 }
 return next;
}

if(typeof module!=='undefined'&&module.exports)module.exports={W,H,validateLayout};
