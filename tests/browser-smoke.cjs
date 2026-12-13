const playwright=require('playwright');
const engine=process.env.BROWSER_ENGINE||'chromium';
if(!['chromium','firefox','webkit'].includes(engine))throw Error('Unsupported browser engine');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await playwright[engine].launch({
  headless:true,executablePath:process.env.BROWSER_EXECUTABLE_PATH||undefined,
 });
 try{
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8765/',{waitUntil:'load'});
  await page.waitForFunction(()=>document.querySelectorAll('#catalog .tile').length>0);
  assert.equal(await page.locator('#rings').textContent(),'Радиусы: выбранные');
  await page.locator('#search').fill('заводы');
  assert(await page.locator('#catalog .tile').count()>0);
  assert(await page.evaluate(()=>[...document.querySelectorAll('#catalog .tile')].every(b=>catalog[b.dataset.buildingIndex].category==='Factories')));
  await page.locator('#catalogReset').click();
  await page.locator('#footprintFilter').selectOption('conflict');
  assert.equal(await page.locator('#catalog .tile').count(),7);
  await page.locator('#search').fill('Prototype Helipad');
  assert.equal(await page.locator('#catalog .tile').count(),1);
  await page.locator('#catalogReset').click();
  assert.equal(await page.locator('#footprintFilter').inputValue(),'');
  assert.equal(await page.locator('#catalog .tile').count(),221);
  await page.locator('#search').fill('Barracks');
  const barracks=page.locator('#catalog [data-building-index="0"]');
  await barracks.click();
  const artworkPath=await page.evaluate(()=>previewArtwork?catalog[0].img:null);
  assert.equal(await barracks.locator('.name').textContent(),'Barracks');
  assert.equal(await page.locator('#buildingDetails strong').textContent(),'Barracks');
  for(const image of [barracks.locator('img'),page.locator('#buildingDetails img')]){
   if(artworkPath){
    assert.equal(await image.getAttribute('src'),artworkPath);
    await page.waitForFunction(img=>img.complete&&img.naturalWidth>0,await image.elementHandle());
   }else{
    assert.equal(await image.count(),0);
   }
  }
  await page.locator('#fit').click();
  const pos=await page.evaluate(()=>({x:ox+scale*2.5,y:oy+scale*2.5}));
  await page.locator('#board').click({position:pos});
  assert.equal(await page.evaluate(()=>objects.length),1);
  const mapLabels=await page.evaluate(()=>{
   const calls=[];
   const fillText=g.fillText, savedScale=scale;
   g.fillText=function(text,x,y){
    calls.push({text,x,y,rotation:g.getTransform().b});
    fillText.call(this,text,x,y);
   };
   try {
    scale=10;
    paint(objects[0]);
    paint({t:55,x:10,y:15,r:false});
    paint({t:55,x:10,y:25,r:true});
   } finally {
    g.fillText=fillText;
    scale=savedScale;
    draw();
   }
   return calls;
  });
  assert.deepEqual(mapLabels.filter(label=>label.x===40).map(label=>label.text),['Barracks']);
  const narrow=mapLabels.filter(label=>label.x===25);
  assert.deepEqual(narrow.map(label=>label.text),['Prototype','Helipad']);
  assert.ok(narrow[0].y<50&&narrow[1].y>50);
  assert.equal(mapLabels.filter(label=>label.x===50).map(label=>label.text).join(' '),'Prototype Helipad');
  assert.ok(mapLabels.every(label=>label.rotation===0));
  await page.locator('#undo').click();
  assert.equal(await page.evaluate(()=>objects.length),0);
  await page.locator('#redo').click();
  assert.equal(await page.evaluate(()=>objects.length),1);
  await page.locator('#save').click();
  await page.reload({waitUntil:'load'});
  assert.equal(await page.evaluate(()=>objects.length),1);
  const legacy={version:2,objects:[{t:0,x:20,y:20,r:true}]};
  await page.locator('#file').setInputFiles({name:'legacy.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(legacy))});
  await page.waitForFunction(()=>objects.length===1&&objects[0].x===20&&objects[0].r);
  const download=page.waitForEvent('download');await page.locator('#export').click();
  const file=await download;const stream=await file.createReadStream();let chunks=[];for await(const chunk of stream)chunks.push(chunk);
  assert.deepEqual(JSON.parse(Buffer.concat(chunks).toString()).objects,legacy.objects);
  const dialog=page.waitForEvent('dialog').then(async d=>{
   const message=d.message();await d.accept();return message;
  });
  await page.locator('#file').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"objects":[{"t":99999,"x":0,"y":0,"r":false}]}')});
  assert.equal(await dialog,'Неверный файл схемы или файл больше 5 МБ');assert.equal(await page.evaluate(()=>objects[0].x),20);
  await page.locator('#save').click();
  assert.equal(await page.locator('#hint').textContent(),'Сохранено');
  await page.locator('#viewOptions > summary').click();
  await page.locator('#rings').click();
  const researchTab=page.locator('#tabs [data-tab-key="Research"]');
  await researchTab.click();
  const researchSearch=page.locator('#extra input[type="text"], #extra input:not([type])');
  await researchSearch.fill('Financier');
  assert.equal(await researchSearch.getAttribute('placeholder'),'Поиск исследований…');
  const before=await page.evaluate(()=>document.documentElement.lang);
  await page.locator('#lang').click();
  await page.waitForFunction(old=>document.documentElement.lang!==old,before);
  const after=await page.evaluate(()=>document.documentElement.lang);
  assert.equal(await researchTab.getAttribute('class'),'active');
  assert.equal(await researchSearch.inputValue(),'Financier');
  assert.equal(await researchSearch.getAttribute('placeholder'),'Search research…');
  assert.equal(await page.locator('#hint').textContent(),'Saved');
  assert.equal(await page.locator('#rings').textContent(),'Rings: all');
  assert.equal(await page.locator('#catalogSort').getAttribute('aria-label'),'Sort');
  assert.equal(await page.locator('#catalogReset').getAttribute('title'),'Reset filters');
  assert.equal(await page.locator('#rarityFilter option[value="Common"]').textContent(),'Common');
  assert.equal(await page.locator('#missingCatalog').isVisible(),false);
  await page.reload({waitUntil:'load'});
  assert.equal(await page.evaluate(()=>document.documentElement.lang),after);
  // Construction tools: select a placed object using the actual canvas.
  await page.locator('[data-mode="select"]').click();
  await page.locator('#fit').click();
  const target=await page.evaluate(()=>({x:ox+scale*(objects[0].x+0.5),y:oy+scale*(objects[0].y+0.5)}));
  await page.locator('#board').click({position:target});
  assert.equal(await page.evaluate(()=>selected.size),1);
  const [oldX,oldRotation]=await page.evaluate(()=>[objects[0].x,objects[0].r]);
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.evaluate(()=>objects[0].x),oldX+1);
  await page.locator('#rotate').click();
  assert.equal(await page.evaluate(()=>objects[0].r),!oldRotation);
  await page.locator('#copy').click();
  assert.equal(await page.evaluate(()=>objects.length),2);
  await page.locator('#del').click();
  assert.equal(await page.evaluate(()=>objects.length),1);
  // The calculation keeps its summary when the layout changes.
  await page.locator('#tabs [data-tab-key="Calc"]').click();
  const calcCount=page.locator('#extra .metric').filter({hasText:/^Buildings/}).locator('b');
  assert.equal(await calcCount.textContent(),'1');
  await page.locator('#undo').click();
  assert.equal(await calcCount.textContent(),'2');
  await page.locator('#lang').click();
  assert.equal(await page.locator('#extra .metric').filter({hasText:/^Постройки/}).locator('b').textContent(),'2');
  await page.locator('#redo').click();
  await page.locator('#lang').click();
  assert.equal(await calcCount.textContent(),'1');

  // Settings controls follow prefDefinitions order.
  await page.locator('#settingsToggle').click();
  await page.locator('#settingsPanel select').nth(0).selectOption('compact');
  await page.locator('#settingsPanel select').nth(1).selectOption('large');
  await page.locator('#settingsPanel select').nth(2).selectOption('left');
  await page.locator('#settingsPanel input[type=checkbox]').nth(2).uncheck();
  await page.reload({waitUntil:'load'});
  assert.equal(await page.locator('body').getAttribute('data-density'),'compact');
  assert.equal(await page.locator('body').getAttribute('data-map-size'),'large');
  assert.equal(await page.locator('body').getAttribute('data-map-side'),'left');
  assert.equal(await page.evaluate(()=>grid),false);
  await page.locator('#settingsToggle').click();
  await page.locator('#settingsPanel button').click();
  assert.equal(await page.locator('body').getAttribute('data-density'),'normal');
  assert.equal(await page.evaluate(()=>grid),true);
  await page.locator('#settingsToggle').click();
  // Gallery: save, reload, restore and delete a custom template.
  await page.locator('#tabs [data-tab-key="Gallery"]').click();
  await page.locator('#extra input').fill('Постройки');
  await page.locator('#lang').click();
  assert.equal(await page.locator('#extra input').inputValue(),'Постройки');
  await page.locator('#lang').click();
  await page.locator('#extra > button').first().click();
  assert.equal(await page.evaluate(()=>gallerySaved.length),1);
  await page.reload({waitUntil:'load'});
  await page.locator('#tabs [data-tab-key="Gallery"]').click();
  const card=page.locator('#extra > div').filter({has:page.getByText('Постройки',{exact:true})});
  await card.waitFor();
  const saved=await page.evaluate(()=>JSON.stringify(gallerySaved[0].objects));
  const replaceDialog=page.waitForEvent('dialog').then(async d=>{
   const message=d.message();await d.accept();return message;
  });
  await card.locator('button').first().click();
  assert.equal(await replaceDialog,'Replace the current base? You can undo this action.');
  assert.equal(await page.evaluate(()=>JSON.stringify(objects)),saved);
  page.once('dialog',d=>d.accept());
  await card.locator('button').last().click();
  assert.equal(await page.evaluate(()=>gallerySaved.length),0);
  await page.locator('[data-mode="select"]').click();
  await page.locator('#search').fill('Soldier Statue');
  await page.locator('#catalog .tile').filter({hasText:'Soldier Statue'}).click();
  assert.equal(await page.evaluate(()=>catalog[type].provisionalFootprint),true);
  await page.locator('#fit').click();
  const statuePos=await page.evaluate(()=>({x:ox+scale*100.5,y:oy+scale*80.5}));
  await page.locator('#board').click({position:statuePos});
  assert.equal(await page.evaluate(()=>objects.some(o=>catalog[o.t].name==='Soldier Statue')),true);
  await page.locator('#save').click();await page.reload({waitUntil:'load'});
  assert.equal(await page.evaluate(()=>objects.some(o=>catalog[o.t].name==='Soldier Statue')),true);
  await page.locator('#tabs [data-tab-key="Coverage"]').click();
  assert.equal(await page.locator('#extra summary').filter({hasText:'Soldier Statue'}).count(),1);
  await page.locator('#extra details').first().locator('summary').click();
  await page.locator('#extra input').nth(0).fill('100.5');
  await page.locator('#extra input').nth(1).fill('20');
  const scenario=page.locator('#extra [aria-live="polite"]');
  assert.match(await scenario.textContent(),/Hypothetical result: 120\.6/);
  await page.locator('#lang').click();
  assert.equal(await page.locator('#tabs [data-tab-key="Coverage"]').textContent(),'Покрытие');
  assert.equal(await page.locator('#extra details').first().getAttribute('open'),'');
  assert.equal(await page.locator('#extra input').nth(0).inputValue(),'100.5');
  assert.match(await scenario.textContent(),/Условный результат: 120,6/);
  assert.equal(await page.evaluate(()=>catalog.length),221);
  assert.equal(await page.evaluate(()=>catalog.filter(t=>t.category==='BlackMarket').length),12);
  // A proposed footprint can focus the map without changing a saved layout.
  const conflictingLayout={version:2,objects:[
   {t:49,x:0,y:0,r:false},
   {t:0,x:10,y:0,r:false},
  ]};
  await page.locator('#file').setInputFiles({
   name:'footprint-conflict.json',mimeType:'application/json',
   buffer:Buffer.from(JSON.stringify(conflictingLayout)),
  });
  await page.waitForFunction(()=>objects.length===2&&objects[0].t===49);
  await page.locator('#tabs [data-tab-key="Stats"]').click();
  await page.locator('#search').fill('Clone Facility');
  await page.locator('#catalog .tile').filter({has:page.getByText('Clone Facility',{exact:true})}).click();
  const check=page.locator('.footprintCheck');
  await check.locator('summary').click();
  await check.locator('input').first().fill('11');
  await check.locator('button[type="submit"]').click();
  assert.match(await check.locator('[role="status"]').textContent(),/X 10, Y 0/);
  const stateBeforeFocus=await page.evaluate(()=>JSON.stringify({objects,history,future,profile}));
  await check.locator('button[type="button"]').click();
  assert.deepEqual(await page.evaluate(()=>footprintPreview.cell),{x:10,y:0});
  const board=await page.locator('#board').boundingBox();
  const startX=board.x+board.width/2,startY=board.y+board.height/2;
  const cameraBeforePan=await page.evaluate(()=>({ox,oy}));
  await page.mouse.move(startX,startY);
  await page.mouse.down({button:'middle'});
  await page.mouse.move(startX+24,startY+16);
  await page.mouse.up({button:'middle'});
  const cameraAfterPan=await page.evaluate(()=>({ox,oy}));
  assert.ok(Math.abs(cameraAfterPan.ox-cameraBeforePan.ox-24)<.01);
  assert.ok(Math.abs(cameraAfterPan.oy-cameraBeforePan.oy-16)<.01);
  assert.deepEqual(await page.evaluate(()=>footprintPreview.cell),{x:10,y:0});
  assert.match(await check.locator('[role="status"]').textContent(),/X 10, Y 0/);
  assert.equal(await page.evaluate(()=>JSON.stringify({objects,history,future,profile})),stateBeforeFocus);
  await check.locator('input').first().fill('10');
  assert.equal(await page.evaluate(()=>footprintPreview),null);
  await check.locator('button[type="submit"]').click();
  assert.match(await check.locator('[role="status"]').textContent(),/Проверено экземпляров: 1/);
  for(const [object,expected] of [
   [{t:49,x:150,y:0,r:false},{x:160,y:5}],
   [{t:49,x:0,y:118,r:true},{x:5,y:128}],
  ]){
   await page.locator('#file').setInputFiles({
    name:'footprint-edge.json',mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({version:2,objects:[object]})),
   });
   await page.waitForFunction(({x,y})=>objects.length===1&&objects[0].x===x&&objects[0].y===y,object);
   assert.equal(await check.locator('[role="status"]').textContent(),'');
   await check.locator('input').first().fill('11');
   await check.locator('button[type="submit"]').click();
   assert.match(await check.locator('[role="status"]').textContent(),/выйдет за карту/);
   await check.locator('button[type="button"]').click();
   assert.deepEqual(await page.evaluate(()=>footprintPreview.cell),expected);
   assert.equal(await page.evaluate(()=>{
    const {x,y}=footprintPreview.cell;
    return Math.abs(ox+(x+.5)*scale-c.width/2)<.01&&Math.abs(oy+(y+.5)*scale-c.height/2)<.01;
   }),true);
  }
  await page.locator('#tabs [data-tab-key="Grid Planner"]').click();
  const external=page.locator('#extra');
  assert.equal(await external.locator('[role="status"]').textContent(),'122 / 122');
  await external.getByRole('checkbox').check();
  assert.equal(await external.locator('[role="status"]').textContent(),'8 / 122');
  await external.getByRole('searchbox').fill('gem deep');
  assert.equal(await external.locator('[role="status"]').textContent(),'1 / 122');
  await external.getByText('Gem Deep Mine',{exact:true}).click();
  await external.getByText('15 × 15',{exact:true}).waitFor();
  await page.locator('#lang').click();
  assert.equal(await external.getByRole('searchbox').inputValue(),'gem deep');
  assert.equal(await external.getByRole('checkbox').isChecked(),true);
  await page.locator('#tabs [data-tab-key="Stats"]').click();
  await page.locator('#search').fill('General Residence');
  await page.locator('#catalog .tile').filter({hasText:'General Residence'}).click();
  const gridCard=page.locator('#buildingDetails .gridReferenceCard');
  await gridCard.locator('summary').click();
  assert.match(await gridCard.textContent(),/13 × 17/);
  assert.match(await gridCard.textContent(),/RC16: 4 × 4 \(placeholder\)/);
  await page.locator('#search').fill('Prototype Helipad');
  await page.locator('#catalog .tile').filter({hasText:'Prototype Helipad'}).click();
  await gridCard.locator('summary').click();
  assert.match(await gridCard.textContent(),/Unspecified \(site default: 8 × 8\)/);
  assert.match(await gridCard.textContent(),/RC16: 5 × 10/);
  assert.deepEqual(errors,[]);
  if(engine==='chromium'&&process.env.DESKTOP_ONLY!=='1'){
  const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try{
   const phone=await mobile.newPage();await phone.goto(page.url(),{waitUntil:'load'});
   await phone.locator('#board').waitFor();
   assert(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert(await phone.locator('#board').evaluate(el=>el.clientWidth>=350));
   await phone.locator('#search').fill('Soldier Statue');
   await phone.locator('#catalog .tile').filter({hasText:'Soldier Statue'}).tap();
   await phone.locator('#fit').tap();
   const pos=await phone.evaluate(()=>({x:ox+scale*80.5,y:oy+scale*64.5}));
   await phone.locator('#board').tap({position:pos});
   assert.equal(await phone.evaluate(()=>objects.length),1);
   await phone.locator('#save').tap();
   await phone.locator('#board').scrollIntoViewIfNeeded();
   const session=await mobile.newCDPSession(phone);
   const rect=await phone.locator('#board').boundingBox();
   const x=rect.x+rect.width/2,y=rect.y+rect.height/2;
   const before=await phone.evaluate(()=>({scale,count:objects.length}));
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x-25,y,id:1},{x:x+25,y,id:2}]});
   await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-65,y,id:1},{x:x+65,y,id:2}]});
   await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   assert(await phone.evaluate(()=>scale)>before.scale);
   assert.equal(await phone.evaluate(()=>objects.length),before.count);
   await session.detach();
  }finally{await mobile.close()}
  }

  console.log(engine+' smoke: catalog, placement, undo/redo, save, legacy import, export, rejected import, language persistence passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
