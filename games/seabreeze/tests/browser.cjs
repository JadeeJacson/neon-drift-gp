// Browser integration tests. Use a manual animation clock for repeatable input,
// and leave the real Canvas, event handling, dialogs and storage in place.
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const entry = pathToFileURL(path.resolve(__dirname,process.env.AIRMAIL_STANDALONE ? '../海风邮局.html' : '../index.html')).href;
const output = process.env.AIRMAIL_SHOTS;
if (output) fs.mkdirSync(output,{recursive:true});

async function run(browser) {
  const errors=[];
  const page=await browser.newPage({viewport:{width:1280,height:720},acceptDownloads:true});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
  page.on('request',r=>{if(!r.url().startsWith('file:')) errors.push('Unexpected network request');});
  page.setDefaultTimeout(6000);
  const shot = async name=>{if(output) await page.screenshot({path:path.join(output,name+'.png')});};
  await page.addInitScript(()=>{
    const BrowserDate = Date;
    let fixedTime;
    window.setTestDate = iso => { fixedTime = BrowserDate.parse(iso); };
    window.Date = class extends BrowserDate {
      constructor(...args) {
        super(...(args.length || fixedTime === undefined ? args : [fixedTime]));
      }
      static now() { return fixedTime ?? BrowserDate.now(); }
    };
    const queue=[];
    let clock=100;
    window.requestAnimationFrame=callback=>queue.push(callback);
    window.step=(n=1)=>{
      while(n-->0) {
        clock+=100;
        for(const cb of queue.splice(0)) cb(clock);
      }
    };
    window.until=selector=>{
      for(let n=0;n<100;n++) {
        if(document.querySelector(selector)) return;
        window.step();
      }
      throw new Error('Timed out waiting for '+selector);
    };
  });
  const mode=()=>page.getAttribute('body','data-screen');
  const step=n=>page.evaluate(n=>window.step(n),n);
  const until=sel=>page.evaluate(s=>window.until(s),sel);
  const click=sel=>page.locator(sel).click();
  const press=key=>page.keyboard.press(key);
  await page.goto(entry);
  await page.evaluate(()=>localStorage.setItem('seabreeze.airmail.v1',JSON.stringify({
    scores:[555,0,0], stars:[1,0,0], route:0
  })));
  await page.reload();
  assert.equal(await page.getAttribute('#challenge','aria-pressed'),'true');
  assert.equal(await page.locator('#stars .lit').count(),0);
  await shot('challenge-menu');
  await click('#start');
  await step(47);
  assert.equal(await page.getAttribute('#drop','class'),'ready');
  await shot('challenge-aim');
  await press('Space');
  await until('#rail i:nth-child(2).miss');
  assert.equal(await page.textContent('#count'),'1/7');
  assert.equal(await page.locator('#rail .miss').count(),1);
  await until('#rail i:nth-child(3).miss');
  await step(270);
  assert.ok(await page.isVisible('#results'));
  await click('#other');
  const registered=await page.textContent('#best');
  assert.match(registered,/最佳 [1-9]/);
  await click('#casual');
  assert.equal(await page.textContent('#best'),'最佳 555 分');
  assert.equal(await page.locator('#stars .lit').count(),1);
  await click('#challenge');
  assert.equal(await page.textContent('#best'),registered);
  await click('#casual');
  assert.equal(await page.textContent('#route'),'橘子海');
  await click('#guide');
  assert.ok(await page.isVisible('#help'));
  await press('Escape');
  await click('#audio');
  await page.reload();
  assert.equal(await page.getAttribute('#audio','aria-label'),'打开声音');
  await click('#start');
  await step(10);
  await page.keyboard.down('ArrowUp');
  await step(6);
  await page.keyboard.up('ArrowUp');
  await press('Escape');
  assert.equal(await mode(),'paused');
  const pixels=()=>page.evaluate(()=>document.getElementById('world').toDataURL('image/jpeg',.5));
  const frozen=await pixels();
  await step(90);
  assert.equal(frozen===await pixels(),true,'paused scene changed');
  await press('Escape');
  assert.equal(await mode(),'flying');
  await step(6);
  assert.notEqual(frozen===await pixels(),true,'keyboard resume failed');
  await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
  assert.equal(await mode(),'paused');
  await click('#reset');
  assert.equal(await page.textContent('#score'),'0000');
  await until('#drop.ready');
  await page.mouse.click(490,245);
  await step(14);
  assert.equal(await page.locator('#rail .miss').count(),1);
  await click('#pauseGame');
  await click('#quit');
  assert.equal(await mode(),'home');

  for(const [i,n] of [7,9,11].entries()) {
    if(i) await press('ArrowRight');
    await click('#start');
    for(let j=0;j<n;j++) {
      if(i===0) {
        const height=await page.evaluate(j=>Airmail.routes[0].heights[j],j);
        await page.mouse.move(420,height);
      }
      await until('#drop.hit');
      if(i===0) await step(6);
      if(j===0 || (i===2 && j===2)) await shot('aim-'+i+'-'+j);
      if(j%2) await click('#drop');
      else await press('Space');
      await step(15);
      assert.equal(await page.textContent('#count'),(j+1)+'/'+n);
      if(i===0 && j===2) {
        assert.match(await page.textContent('#tip'),/海豚/);
        await step(4);
        await shot('pod');
      }
    }
    await until('#results[open]');
    await shot('done-'+i);
    assert.equal(await mode(),'results');
    if(i===0) {
      assert.equal(await page.textContent('#collected'),'21/21');
      assert.equal(await page.locator('#rail .perfect').count(),7);
      assert.equal(await page.textContent('#score'),'2185');
    }
    const [download]=await Promise.all([page.waitForEvent('download'),click('#download')]);
    assert.ok(download.suggestedFilename().endsWith('.png'));
    const data=fs.readFileSync(await download.path());
    assert.equal(data.subarray(1,4).toString(),'PNG');
    assert.equal(data.readUInt32BE(16),1200);
    assert.equal(data.readUInt32BE(20),760);
    if(output) fs.writeFileSync(path.join(output,'mail-'+i+'.png'),data);
    await click('#other');
    const best=await page.textContent('#best');
    assert.match(best,/最佳 [1-9]/);
    await page.reload();
    assert.equal(await page.textContent('#best'),best);
    assert.ok(await page.locator('#stars .lit').count()>=2);
    console.log('ROUTE',i+1,n,'letters received, postcard verified');
  }

  await click('#start');
  await step(510);
  assert.equal(await page.textContent('#count'),'0/11');
  assert.equal(await page.textContent('#headline'),'平安返航');
  await click('#again');
  assert.equal(await mode(),'flying');
  assert.equal(await page.textContent('#score'),'0000');
  await press('Escape');
  await click('#quit');
  const regularBest = await page.textContent('#best');
  await page.evaluate(() => window.setTestDate('2027-01-01T23:59:59Z'));
  await click('#daily');
  assert.ok(await page.isDisabled('#next'));
  assert.match(await page.textContent('#index'),/2027-01-01/);
  await click('#start');
  assert.equal(await page.locator('#rail i').count(),8);
  await page.evaluate(() => window.setTestDate('2027-01-02T00:00:00Z'));
  await step(420);
  assert.ok(await page.isVisible('#results'));
  assert.match(await page.textContent('#report'),/2027-01-01/);
  const [postcard] = await Promise.all([page.waitForEvent('download'),click('#download')]);
  assert.match(postcard.suggestedFilename(), /每日-2027-01-01-\d+\.png$/);
  const savedDaily = await page.evaluate(() => ({
    flown: JSON.parse(localStorage.getItem('seabreeze.daily.v1.2027-01-01')),
    upcoming: localStorage.getItem('seabreeze.daily.v1.2027-01-02')
  }));
  assert.ok(Number.isInteger(savedDaily.flown.score));
  assert.equal(savedDaily.upcoming, null);
  await click('#other');
  assert.match(await page.textContent('#index'),/2027-01-02/);
  assert.equal(await page.textContent('#best'),'8 站待投递');
  await click('#casual');
  assert.equal(await page.textContent('#best'),regularBest);
  await page.evaluate(() => window.setTestDate('2027-01-01T20:00:00Z'));
  await click('#daily');
  assert.equal(await page.textContent('#best'),'当日最佳 '+savedDaily.flown.score+' 分');
  console.log('DAILY_OK stations=8 rollover=1 datedRecord=1 datedDownload=1');
  await page.close();

  const phone=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  phone.on('pageerror',e=>errors.push(e.message));
  await phone.addInitScript(()=>{
    Object.defineProperty(window,'localStorage',{get(){throw new Error('Unavailable');}});
  });
  await phone.goto(entry);
  if(output) await phone.screenshot({path:path.join(output,'challenge-mobile.png')});
  await phone.tap('#casual');
  await phone.tap('#start');
  const touch=await phone.context().newCDPSession(phone);
  const event=(type,points)=>touch.send('Input.dispatchTouchEvent',{type,touchPoints:points});
  await event('touchStart',[{x:180,y:350}]);
  await event('touchMove',[{x:180,y:305}]);
  await event('touchEnd',[]);
  await phone.waitForSelector('#drop.hit',{timeout:12000});
  const snap=output && phone.screenshot({path:path.join(output,'mobile-aim.png')});
  await phone.tap('#drop');
  if(snap) await snap;
  await phone.waitForSelector('#rail .hit, #rail .perfect',{timeout:5000});
  assert.equal(await phone.textContent('#count'),'1/7');
  await phone.tap('#pauseGame');
  await phone.tap('#resume');
  assert.equal(await phone.getAttribute('body','data-screen'),'flying');
  await phone.close();
  assert.deepEqual(errors,[]);
  console.log('BROWSER_OK desktop=3 letters=27 touch=1 errors=0');
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.AIRMAIL_CHROME || undefined});
  try { await run(browser); } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
