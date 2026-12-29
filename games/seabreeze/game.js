(() => {
  'use strict';

  const { routes, dailyRoute, places, Flight, offset, clamp, HIGH, LOW } = Airmail;
  const $ = id => document.getElementById(id);
  const world = $('world');
  const scene = Seascape.create(world);
  const keys = new Set();
  const storageKey = 'seabreeze.airmail.v1';
  // Keep the original route slots so existing casual flights retain their records.
  const slots = routes.length*2;
  const recordSlot = () => settings.route + (settings.challenge ? routes.length : 0);
  const settings = { route: 0, muted: false, challenge: true, daily: false,
    scores: Array(slots).fill(0), stars: Array(slots).fill(0) };

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved) {
      if (Number.isInteger(saved.route) && routes[saved.route]) settings.route = saved.route;
      settings.muted = saved.muted === true;
      settings.challenge = saved.challenge !== false;
      settings.daily = saved.daily === true;
      for (const k of ['scores','stars']) {
        settings[k] = Array.from({length:slots},(_,i) => Number.isSafeInteger(saved[k]?.[i]) ? Math.max(0,saved[k][i]) : 0);
      }
    }
  } catch { /* Disabled or malformed storage should not prevent a flight. */ }
  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(settings)); }
    catch { /* Continue with in-memory records. */ }
  }
  const dailyKey = day => 'seabreeze.daily.v1.' + day;
  function dailyRecord(day) {
    try {
      const result = JSON.parse(localStorage.getItem(dailyKey(day)));
      if (Number.isSafeInteger(result?.score) && result.score >= 0 &&
          Number.isInteger(result.stars) && result.stars >= 0 && result.stars <= 3) return result;
    } catch { /* A disabled or invalid record can be ignored. */ }
    return null;
  }
  const dailyRecords = new Map();
  function bestDaily(day) {
    const local = dailyRecords.get(day);
    const stored = dailyRecord(day);
    if (!local || !stored) return local || stored;
    return { score: Math.max(local.score, stored.score), stars: Math.max(local.stars, stored.stars) };
  }

  let mode = 'home', flight = null, fx = [], pointer = null;
  let dailyPreview = null;
  let layout, previous = 0, seconds = 0, trail = 0, tipUntil = 0;
  const two = number => String(number).padStart(2,'0');
  const active = () => mode === 'flying';
  const touch = matchMedia('(pointer: coarse)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  // Short procedural effects only. Audio starts from a user gesture.
  let audio, master, prop, motor;
  function sound() {
    if (!audio && !settings.muted && (window.AudioContext || window.webkitAudioContext)) {
      try {
        audio = new (window.AudioContext || window.webkitAudioContext)();
        master = audio.createGain();
        master.connect(audio.destination);
        motor = audio.createGain();
        motor.gain.value = 0;
        motor.connect(master);
        prop = audio.createOscillator();
        prop.type = 'triangle';
        prop.frequency.value = 72;
        prop.connect(motor);
        prop.start();
      } catch { audio = null; }
    }
    if (audio) {
      if (audio.state === 'suspended' && !settings.muted) audio.resume().catch(()=>{});
      master.gain.setTargetAtTime(settings.muted ? 0 : .48, audio.currentTime, .012);
      motor.gain.setTargetAtTime(active() ? .065 : 0, audio.currentTime, .065);
    }
    const label = settings.muted ? '打开声音' : '关闭声音';
    $('audio').setAttribute('aria-label',label);
    $('audio').title = label;
    $('audio').querySelector('use').setAttribute('href',settings.muted ? '#mute' : '#sound');
  }
  function effect(type) {
    if (!audio || settings.muted) return;
    const [from,to,length,volume,wave] = {
      stamp: [1120,1950,.084,.13,'sine'],
      drop: [350,76,.19,.15,'triangle'],
      miss: [160,42,.31,.20,'sine'],
      hit: [540,930,.2,.19,'sine'],
      perfect: [710,1340,.26,.21,'sine'],
      menu: [350,210,.08,.12,'triangle']
    }[type];
    const osc=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime;
    osc.type=wave;
    osc.frequency.setValueAtTime(from,t);
    osc.frequency.exponentialRampToValueAtTime(to,t+length);
    gain.gain.setValueAtTime(.001,t);
    gain.gain.linearRampToValueAtTime(volume,t+.009);
    gain.gain.exponentialRampToValueAtTime(.001,t+length);
    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t+length+.015);
  }

  function show(screen) {
    mode = document.body.dataset.screen = screen;
    keys.clear();
    pointer = null;
    const home = mode === 'home';
    for(const id of ['home','lobby','guide']) $(id).hidden = !home;
    for(const id of ['controls','progress','stats','pauseGame']) $(id).hidden = home;
    if (audio || active()) sound();
    previous = 0;
  }

  function select(index) {
    const n = settings.route = (index+routes.length) % routes.length;
    dailyPreview = settings.daily ? dailyRoute() : null;
    const route = dailyPreview?.route ?? routes[n];
    const previewIndex = dailyPreview?.index ?? n;
    document.body.classList.toggle('night', previewIndex===2);
    $('index').textContent = dailyPreview ? dailyPreview.day+' · UTC' : 'NO. '+two(n+1)+' / 03　·　'+route.time;
    $('route').textContent = route.name;
    const slot=recordSlot();
    const dailyBest = dailyPreview && bestDaily(dailyPreview.day);
    const score = dailyPreview ? dailyBest?.score : settings.scores[slot] || undefined;
    const stars = dailyPreview ? dailyBest?.stars ?? 0 : settings.stars[slot];
    $('casual').setAttribute('aria-pressed',String(!settings.daily && !settings.challenge));
    $('challenge').setAttribute('aria-pressed',String(!settings.daily && settings.challenge));
    $('daily').setAttribute('aria-pressed',String(settings.daily));
    $('prev').disabled = $('next').disabled = settings.daily;
    $('detail').textContent = dailyPreview ? '8 站 · 变风 · 两艘渔船' :
      settings.challenge ? '每站先收邮票 · 无绿灯' : route.note;
    $('best').textContent = score === undefined ? route.course.length+' 站待投递' :
      (dailyPreview ? '当日最佳 ' : '最佳 ')+score+' 分';
    $('stars').replaceChildren();
    for(let i=0;i<3;i++) {
      const star=$('collected').previousElementSibling.cloneNode(true);
      star.classList.toggle('lit', i<stars);
      $('stars').append(star);
    }
    $('stars').setAttribute('aria-label', stars+' 星');
    if (audio) effect('menu');
    save();
    draw();
  }

  function leave() {
    for(const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
    flight = null;
    show('home');
    select(settings.route);
  }
  function start() {
    for(const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
    document.activeElement.blur();
    // A retry keeps the route that was started, even across UTC midnight.
    const daily = settings.daily ? flight?.daily ?? dailyRoute() : null;
    flight = new Flight(settings.route, settings.challenge, daily);
    $('pauseTip').textContent = flight.challenge ?
      '挂号挑战中，每站至少收一枚本组邮票。白圈对准条纹区或渔船虚线框，单击或按空格投信。' :
      '上下移动鼠标或按方向键调整高度。看到绿色提示后，点一下或按空格投信。';
    fx = [];
    trail = tipUntil = 0;
    show('flying');
    $('rail').replaceChildren(...flight.stops.map(()=>document.createElement('i')));
    updateHUD();
    draw();
  }
  function pause() {
    if (!active()) return;
    show('paused');
    $('paused').showModal();
  }
  function resume() {
    if (mode!=='paused') return;
    $('paused').close();
    document.activeElement.blur();
    show('flying');
  }
  function setText(id,content) {
    if ($(id).textContent !== content) $(id).textContent = content;
  }
  function hint(msg, duration) {
    setText('tip',msg);
    tipUntil=flight.t+duration;
  }
  function updateHUD() {
    const f=flight, g=f.guide;
    setText('score',String(f.score).padStart(4,'0'));
    setText('count',f.delivered+'/'+f.stops.length);
    setText('collected',f.collected+'/'+f.stamps.length);
    if (f.target) {
      const st=f.target;
      const wind=st.wind===0?'静风':(st.wind>0?'顺风 →':'逆风 ←');
      setText('destination',two(f.next+1)+' · '+places[st.kind][0]+'　'+wind+(st.boat ? '　船'+(st.boat>0?'→':'←'):''));
    } else setText('destination','投递结束　·　返航');
    $('drop').className=g?.cue?'hit':g?.ready?'ready':'';
    setText('dropText',f.needsStamp?'缺邮票':f.parcel?'飞行中':g?.cue?'投信！':'投信');
    if (f.t<tipUntil && !g?.cue && !g?.ready) return;
    const action = touch.matches?'点「投信」':'单击或按空格';
    let message = touch.matches?'上下拖动飞机，收集金色邮票':'上下移动鼠标或按 ↑ ↓，收集金色邮票';
    if(g?.cue) message = '绿灯亮了！'+action;
    else if(f.parcel) message = '信件已投出';
    else if(!f.target) message = '最后一站飞过了，准备返航';
    else if(f.needsStamp) message = (touch.matches?'上下拖动':'鼠标或 ↑ ↓')+'，每站先收一枚邮票';
    else if(f.challenge) message = !g.ready ? '已贴邮票，靠近后瞄准白圈' :
      (f.target.boat?'白圈对准虚线框，':'白圈对准条纹区，')+action;
    else if(g?.ready) message = g.error>0?'已飞过落点，下次早一点':'等落点变绿，再'+action;
    else if(f.next>0) message = f.combo>=2 ? '连续送达 '+f.combo+' 站　·　邮票每枚 +25' : '看虚线落点，绿灯时'+action;
    setText('tip', message);
  }
  function drop() {
    if (!active()) return;
    if (!flight.drop() && flight.target && !flight.parcel) {
      hint(flight.needsStamp?'先收本组的一枚邮票':'再靠近收信点一些',1.1);
    }
    updateHUD();
  }

  function feedback() {
    const f=flight;
    if(f.t>=trail) {
      trail=f.t+.033;
      fx.push({t:f.t, x:layout.planeX-54, y:f.y, type:'trail'});
    }
    fx=fx.filter(e=>f.t-e.t < (e.type==='trail' ? .8 : e.type==='pod' ? 2.5 : 1.25));
    for(const event of f.events) {
      const {type,stop,stamp,error,points}=event;
      effect(type);
      if(type==='drop') continue;
      if(type==='stamp') {
        fx.push({type,t:f.t,x:layout.planeX+14,y:stamp.y,color:'#ffbc29'});
        continue;
      }
      $('rail').children[f.next-1].className=type;
      const word=type==='miss' ? (event.noStamp?'未集票，漏投':error==null?'错过了':error<0?'投早了':'投晚了') :
        (type==='perfect'?'正中！':'送达 ')+ ' +'+points;
      const x=layout.planeX+offset(stop,f.t,f.route.speed);
      fx.push({type,word,t:f.t,x,y:stop.y-49,color:type==='miss'?'#ab3929':'#08735e'});
      if(f.combo && f.combo%3===0) {
        fx.push({type:'pod',t:f.t});
        hint('连送 '+f.combo+' 站，海豚跟上来了！',1.85);
      } else hint(word+(f.combo>1?'　·　连续送达 '+f.combo+' 站':''),1.26);
    }
    f.events.length=0;
  }
  function makeCard(f) {
    const card=$('card'), c=card.getContext('2d');
    const art=document.createElement('canvas');
    art.width=1440;
    art.height=720;
    Seascape.create(art).render({ index:f.index,seconds:f.t });
    c.fillStyle='#fff9e8';
    c.fillRect(0,0,1200,760);
    c.drawImage(art,0,46,1440,630,20,20,1160,508);
    c.textAlign='left';
    c.fillStyle=f.index===2?'#fff4dc':'#193e52';
    c.font='bold 34px Consolas, monospace';
    c.fillText('SEABREEZE   /   AIR MAIL',65,101);
    c.font='900 79px "Microsoft YaHei", sans-serif';
    c.fillText(f.route.name,60,197);
    c.font='bold 32px "Microsoft YaHei", sans-serif';
    const subtitle = f.daily ? '每日航线  '+f.daily.day+' UTC' :
      f.route.title+'航线   ·   '+f.route.time+(f.challenge?'   ·   挂号挑战':'');
    c.fillText(subtitle,66,256);
    c.fillStyle='#17384b';
    c.font='bold 42px "Microsoft YaHei", sans-serif';
    c.fillText('送达 '+f.delivered+'/'+f.stops.length+'　正中 '+f.perfect+'　邮票 '+f.collected+'/'+f.stamps.length,55,601);
    const last=f.stops.findLast(st=>st.result==='hit' || st.result==='perfect');
    c.font='32px "Microsoft YaHei", sans-serif';
    c.fillText(last ? places[last.kind][1] : '今天的信还在邮袋里，明天再飞一次吧。',55,666);
    c.fillStyle='#496774';
    c.font='bold 25px "Microsoft YaHei", sans-serif';
    c.fillText(last ? '—— 来自'+places[last.kind][0]+'的回信' : '—— 海风邮局',55,715);
    c.save();
    c.translate(1012,606);
    c.rotate(-.17);
    c.strokeStyle=c.fillStyle='#be3e30';
    c.lineWidth=5;
    for(const r of [124,113]) {
      c.beginPath();
      c.arc(0,0,r,0,Math.PI*2);
      c.stroke();
    }
    c.textAlign='center';
    c.font='bold 29px "Microsoft YaHei", sans-serif';
    c.fillText('海 风 邮 局',0,-46);
    c.font='bold 63px Consolas, monospace';
    c.fillText(String(f.score),0,20);
    c.font='bold 35px sans-serif';
    c.fillText('★'.repeat(f.stars)+'☆'.repeat(3-f.stars),0,70);
    c.restore();
  }
  function end() {
    const f=flight;
    let record;
    if (f.daily) {
      const day = f.daily.day;
      const best = bestDaily(day);
      record = !best || f.score > best.score;
      const next = { score: Math.max(f.score, best?.score ?? 0), stars: Math.max(f.stars, best?.stars ?? 0) };
      dailyRecords.set(day, next);
      try { localStorage.setItem(dailyKey(day), JSON.stringify(next)); }
      catch { /* The record remains available for this session. */ }
    } else {
      const slot=recordSlot();
      record=f.score>settings.scores[slot];
      settings.scores[slot]=Math.max(f.score,settings.scores[slot]);
      settings.stars[slot]=Math.max(f.stars,settings.stars[slot]);
      save();
    }
    show('results');
    makeCard(f);
    const modeLabel = f.daily ? '每日航线 '+f.daily.day : f.challenge ? '挂号挑战' : '休闲';
    $('report').textContent=modeLabel+'　/　'+f.route.name+'　·　'+f.score+' 分';
    $('headline').textContent=f.delivered===f.stops.length?'每封信都到了！':f.delivered?'收到回信了':'平安返航';
    $('summary').textContent=(record?'新纪录！ ':'')+'最长连送 '+f.bestCombo+' 站　·　'+
      (f.stars===3?'三星航线完成':'全部送达且收集一半邮票可得三星');
    $('results').showModal();
  }

  function draw() {
    layout=scene.render({index:flight?.index ?? dailyPreview?.index ?? settings.route, seconds, flight, fx});
  }
  function resize() {
    const dpr=Math.min(devicePixelRatio||1, 2, 2360/world.clientWidth);
    world.width=Math.max(1,Math.round(world.clientWidth*dpr));
    world.height=Math.max(1,Math.round(world.clientHeight*dpr));
    draw();
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || mode==='paused' || mode==='results' || $('help').open) return;
    if(mode==='home' && (reduced.matches || now-previous<1000/32)) return;
    const elapsed=previous?clamp((now-previous)*.001,0,.1):0;
    previous=now;
    seconds+=elapsed;
    if (active()) {
      const up=keys.has('ArrowUp') || keys.has('KeyW');
      const down=keys.has('ArrowDown') || keys.has('KeyS');
      flight.advance(elapsed,Number(down)-Number(up));
      if(audio) prop.frequency.setTargetAtTime(74-flight.vy*.039,audio.currentTime,.05);
      feedback();
      updateHUD();
    }
    draw();
    if(active() && flight.finished) end();
  }

  $('prev').onclick=()=>select(settings.route-1);
  $('next').onclick=()=>select(settings.route+1);
  $('casual').onclick=()=>{ settings.daily=false; settings.challenge=false; select(settings.route); };
  $('challenge').onclick=()=>{ settings.daily=false; settings.challenge=true; select(settings.route); };
  $('daily').onclick=()=>{ settings.daily=true; select(settings.route); };
  $('start').onclick=$('again').onclick=$('reset').onclick=start;
  $('audio').onclick=()=>{ settings.muted=!settings.muted; sound(); save(); };
  $('guide').onclick=()=>$('help').showModal();
  $('gotIt').onclick=()=>$('help').close();
  $('pauseGame').onclick=pause;
  $('resume').onclick=resume;
  $('quit').onclick=$('other').onclick=leave;
  $('paused').oncancel=e=>{e.preventDefault();resume();};
  $('results').oncancel=e=>{e.preventDefault();leave();};
  $('download').onclick=()=>{
    const a=document.createElement('a');
    const modeSuffix = flight.daily ? '-每日-'+flight.daily.day : flight.challenge ? '-挂号挑战' : '';
    a.download='海风邮局-'+flight.route.name+modeSuffix+'-'+flight.score+'.png';
    a.href=$('card').toDataURL('image/png');
    a.click();
  };
  $('drop').onpointerdown=e=>{if(e.button===0) drop();};
  $('drop').onclick=e=>{if(e.detail===0) drop();};
  function altitude(y) {
    return y/layoutScale()-layout.pad;
  }
  function layoutScale() { return world.clientHeight/layout.H; }
  world.onpointerdown=e=>{
    if(!active() || e.button!==0) return;
    if(e.pointerType==='mouse') { drop(); return; }
    if(pointer) return;
    pointer={id:e.pointerId,y:e.clientY,goal:flight.goal};
    world.setPointerCapture(e.pointerId);
  };
  world.onpointermove=e=>{
    if(!active()) return;
    if(e.pointerType==='mouse') {
      flight.goal=clamp(altitude(e.clientY),HIGH,LOW);
    } else if(pointer?.id===e.pointerId) {
      flight.goal=clamp(pointer.goal+(e.clientY-pointer.y)/layoutScale()*1.22,HIGH,LOW);
    }
  };
  world.onlostpointercapture=e=>{if(pointer?.id===e.pointerId) pointer=null;};
  window.addEventListener('keydown',e=>{
    if(e.altKey || e.ctrlKey || e.metaKey || $('help').open || mode==='results') return;
    if(mode==='home') {
      if(e.repeat) return;
      if(!settings.daily && e.code==='ArrowRight') select(settings.route+1);
      if(!settings.daily && e.code==='ArrowLeft') select(settings.route-1);
      if((e.code==='Enter'||e.code==='Space') && document.activeElement===document.body) {
        e.preventDefault();
        start();
      }
      return;
    }
    if(e.code==='Escape' || e.code==='KeyP') {
      e.preventDefault();
      if(!e.repeat) active()?pause():resume();
    } else if(active() && ['Space','ArrowUp','ArrowDown','KeyW','KeyS'].includes(e.code)) {
      e.preventDefault();
      if(e.code==='Space') { if(!e.repeat) drop(); }
      else keys.add(e.code);
    }
  });
  window.addEventListener('keyup',e=>keys.delete(e.code));
  window.addEventListener('blur',pause);
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) pause(); previous=0; });
  window.addEventListener('resize',resize);
  resize();
  select(settings.route);
  setInterval(() => {
    if (mode === 'home' && settings.daily && dailyPreview?.day !== dailyRoute().day) select(settings.route);
  }, 15000);
  if (settings.muted) sound();
  requestAnimationFrame(frame);
})();
