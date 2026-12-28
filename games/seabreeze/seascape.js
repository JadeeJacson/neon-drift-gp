/* All scenery, aircraft and postal marks are drawn locally. Coordinates in the
 * flight band are the same units as the simulation, even on portrait screens. */
const Seascape = (() => {
  'use strict';

  const { clamp, point, offset } = Airmail;
  const TAU = 2 * Math.PI;
  const ink = '#182e42', cream = '#fff2d2', red = '#ee492f', jade = '#1de8b1';
  const palettes = [
    { sky: ['#4c99bb', '#a2cfd6', '#ffe5b7', '#ffaf72'], sea: ['#f7b58d', '#70acb7', '#357e92', '#173c56'],
      clouds: ['#db99a0', '#fbb898', '#ffdeac', '#fff2cb'], sun: '#fffbd5', glow: '#ffb947',
      hills: ['#bc8e90','#966d7d','#575c77'], rock: ['#303950','#664e52','#c37956','#ffb66c'],
      leaf: ['#183f48','#286056','#6d894c','#b1ae5a'], wall: '#ffdc9b', roof: '#c24530', night: false },
    { sky: ['#2077ae', '#46b6d0', '#93e2e4', '#fff7d3'], sea: ['#7de1ce', '#19afa9', '#147990', '#163e61'],
      clouds: ['#8dbbdc','#aadadd','#e5f4e9','#fffde6'], sun: '#fffde5', glow: '#ffefd1',
      hills: ['#7cbcc3','#5698ae','#2e718e'], rock: ['#203e53','#475963','#977457','#ffca86'],
      leaf: ['#0c5059','#1b8172','#6ea749','#d1d662'], wall: '#fff1bf', roof: '#ea6636', night: false },
    { sky: ['#101b48','#303879','#805f93','#ed9682'], sea: ['#d88192','#526097','#2d4378','#101c3a'],
      clouds: ['#3b4374','#565585','#977392','#df9ca2'], sun: '#fff5d3', glow: '#ffe4c1',
      hills: ['#785881','#4f497a','#343762'], rock: ['#141e39','#273152','#47405a','#c47a66'],
      leaf: ['#101932','#1a2c4b','#324261','#527074'], wall: '#b88b8b', roof: '#8d4254', night: true }
  ];
  function random(seed) {
    return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  }
  const wrap = (n, w) => ((n % w) + w) % w;

  function create(canvas) {
    const ctx = canvas.getContext('2d', { alpha: false });
    let c = ctx, W, H, pad, unit, sea, sunX, sunY, p, time, route, planeX;
    let skyCache, grain, cloudBank, cacheKey;
    const box = (x,y,w,h,col) => { c.fillStyle = col; c.fillRect(x,y,w,h); };
    function oval(x,y,rx,ry,color,angle=0) {
      c.fillStyle = color;
      c.beginPath();
      c.ellipse(x,y,rx,ry,angle,0,TAU);
      c.fill();
    }
    function path(coords, color, width = 0) {
      c.beginPath();
      c.moveTo(coords[0],coords[1]);
      for (let i=2; i<coords.length; i+=2) c.lineTo(coords[i],coords[i+1]);
      if (width) {
        c.strokeStyle = color;
        c.lineWidth = width;
        c.stroke();
      } else {
        c.fillStyle = color;
        c.closePath();
        c.fill();
      }
    }
    function grad(y1,y2,colors) {
      const g = c.createLinearGradient(0,y1,0,y2);
      colors.forEach((col,i) => g.addColorStop(i/(colors.length-1),col));
      return g;
    }
    function light(x,y,r,color,strength) {
      c.save();
      c.globalAlpha *= strength;
      const g = c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,color);
      g.addColorStop(1,color+'00');
      box(x-r,y-r,r*2,r*2,g);
      c.restore();
    }
    function text(label,x,y,size,color,weight=700,align='center') {
      c.font = weight+' '+size+'px "Segoe UI", "Microsoft YaHei", sans-serif';
      c.fillStyle = color;
      c.textAlign = align;
      c.textBaseline = 'middle';
      c.fillText(label,x,y);
    }
    function at(x,y,scale=1,angle=0) {
      c.save();
      c.translate(x,y);
      c.scale(scale,scale);
      if (angle) c.rotate(angle);
    }
    function buffer(w,h,paint,density=1) {
      const off = document.createElement('canvas');
      off.width = Math.ceil(w * density);
      off.height = Math.ceil(h * density);
      const prev = c;
      c = off.getContext('2d');
      c.scale(density,density);
      try { paint(); } finally { c = prev; }
      return off;
    }

    // Layer a series of wind-swept lobes over the flat cloud base, with a
    // separate sunlit rim, midtone and ragged shadow on each lobe.
    function cloud(seed) {
      const rnd = random(seed);
      return buffer(600,236,() => {
        const tones = p.clouds;
        const lobes = [];
        for (let i=0;i<24;i++) {
          const x = 56+i*20;
          const h = (1-Math.abs(x-310)/310) * (80+65*rnd());
          const radius = (18 + rnd()*35) * (.56 + h/138);
          const y = 204 - h;
          lobes.push([x,y,radius]);
          for(let k=0;k<5;k++) {
            const a = rnd()*TAU;
            lobes.push([x+Math.cos(a)*radius*.9,y+Math.sin(a)*radius*.76,radius*(.16+.21*rnd())]);
          }
        }
        for (let layer=0;layer<4;layer++) {
          const col = tones[3-layer];
          for (const [x,y,r] of lobes) {
            const yy = y+(207-y)*layer*.23 + layer*3;
            if (yy >= 207) continue;
            const xx = x + layer*5;
            oval(xx,yy,r*1.12,Math.min(210-yy,r)*.92,col);
            if (r>25) box(xx-r*.85,yy,r*1.72,207-yy,col);
          }
        }
        for (let i=0;i<90;i++) {
          const x = rnd()*545, y = 195+rnd()*31;
          oval(x,y,Math.min(x,600-x,5+rnd()*68),1+rnd()*3,tones[+(i%7===0)]);
        }
      },1.5);
    }
    function prepare() {
      const key = [route, W,H,unit,sunX,sunY].join('/');
      if (key === cacheKey) return;
      cacheKey = key;
      cloudBank = [cloud(23), cloud(64), cloud(112)];
      skyCache = buffer(W,H,() => {
        const rnd = random(1273);
        box(0,0,W,sea+1,grad(0,sea,p.sky));
        box(0,sea,W,H-sea,grad(sea,H,p.sea));
        light(sunX,sunY,320,p.glow,p.night ? .21 : .54);
        if (p.night) {
          for(let i=0;i<W*.17;i++) {
            oval(rnd()*W,rnd()*sea*.81,.4+rnd(),.4+rnd(),i%4?'#fffcdcbd':'#ffdea9');
          }
        }
        const radius = p.night?42:route===0?64:46;
        for (let i=3;i>0;i--) oval(sunX,sunY,radius+10*i,radius+10*i,p.sun+'12');
        oval(sunX,sunY,radius,radius,p.sun);
        if(p.night) {
          for(let i=0;i<9;i++) oval(sunX+rnd()*52-26,sunY+rnd()*43-22,rnd()*6+2,rnd()*5+3,'#e4bbb04a');
        }
        for(let i=0;i<W*.11;i++) {
          const x = rnd()*W, y = sea - 8 - rnd()**1.35*240;
          oval(x,y,(rnd()**2)*85+8,.6+rnd()*2.3,p.clouds[3]+'5f',-.014);
        }
        for(let i=0;i<W*1.4;i++) {
          const x=rnd()*W, u=rnd()**1.8, y=sea+u*(H-sea);
          oval(x,y,(.6+u)*(rnd()**2*37+1),.4+u*rnd()*2.2,
            i%3?'#fffae433':'#102f4a30',-.015);
        }
      },Math.min(unit,1.5));
      if (!grain) {
        grain = buffer(192,192,() => {
          const data = c.createImageData(192,192), rnd = random(5728);
          for(let i=0;i<data.data.length;i+=4) {
            data.data[i]=data.data[i+1]=data.data[i+2]=rnd()>.5?255:0;
            data.data[i+3]=rnd()*18;
          }
          c.putImageData(data,0,0);
        });
      }
    }

    function sky(scroll) {
      c.drawImage(skyCache,0,0,W,H);
      for (let i=0;i<7;i++) {
        const scale = [.92,.46,.31,1,.51,.66,.34][i];
        const x = wrap([-.03,.29,.58,.88,1.13,1.40,.75][i]*1560 - scroll*.038 - time*2.6 + 345, Math.max(W+620,2260))-345;
        const y = sea - [146,102,65,211,162,125,88][i];
        c.drawImage(cloudBank[i%3],x-300*scale,y-212*scale,600*scale,236*scale);
      }
      // Two overlapping coastlines leave a gap at the reflection.
      for (let j=0;j<3;j++) {
        const step = 11+j*3;
        const shift = scroll * [.044,.095,.17][j];
        const coords = [-step,sea+1];
        for(let i=0;i<W/step+4;i++) {
          const u = Math.floor(shift/step)+i-1;
          const x = u*step - shift;
          const hills = .44+.23*Math.cos(u*.16+j)+.25*Math.sin(u*.078 + j*3)+.12*Math.sin(u*.39+j)+.04*Math.sin(u*4.7);
          const open = clamp((Math.abs(x-sunX)-46)/268,0,1);
          const y = sea + j*.5 - Math.max(0,hills*(125-36*j))*(.12+.88*open);
          coords.push(x,y);
        }
        coords.push(W+step,sea+2);
        path(coords,p.hills[j]);
        if (j>0) {
          for(let i=2;i<coords.length-4;i+=2) {
            const x=coords[i],y=coords[i+1];
            const village = random((Math.floor(shift/step)+i/2)*27379+j*113);
            if (y>sea-9 || village()>.64) continue;
            box(x,y+4,3+village()*4,sea-y-5,p.hills[j]);
            box(x+3,y+1+village()*(sea-y-4),2+village()*3,1.6,p.night?'#ffe8ab':'#ffedc685');
          }
        }
      }
      light(sunX,sea-45,152,p.glow,p.night ? .12 : .37);
      box(0,sea,W,1.4,'#fff5ca88');
      // Sparkles drift and shimmer independently of the camera.
      const rnd = random(4321);
      for(let i=0;i<275;i++) {
        const t = rnd()**1.8, width=60+140*t;
        const x=sunX+(rnd()+rnd()-1)*width+Math.sin(i*7+time*2)*9;
        const y=sea+3+t*(H-sea);
        const phase = .5+.5*Math.sin(time*(1.8+rnd()*2)+i*42);
        c.globalAlpha = (.16+.79*phase)*(1-.55*t);
        oval(x,y,(1+16*phase)*(1.4-t),.48+rnd()*(.6+2*t),p.sun);
      }
      c.globalAlpha = 1;
      for(let i=0;i<128;i++) {
        const u = rnd();
        const x=wrap(rnd()*W-scroll*(.2+u*.32)-time*8,W);
        oval(x,sea+u*(H-sea),rnd()*25+2,.5+u*1.3,i%4?'#fffeeb75':'#12476050');
      }
      for(let i=0;i<6;i++) {
        const x=wrap((.38+(.6*i))*745-scroll*.24-time*(4+i)+48,W+96)-48;
        const y=sea+10+(i*27)%89;
        at(x,y,.38+i%3*.2,.045*Math.sin(time*1.5+i));
        path([-19,-4,20,-4,12,1,-13,1],p.rock[0]);
        path([-16,-6,1,-52,1,-7],p.night?'#d9a8ab':'#ffefcd');
        path([4,-44,15,-9,4,-7],i%2?cream:'#f46b42');
        path([17,0,59,2,28,3], '#ffeaca88');
        c.restore();
      }
      for(let i=0;i<9;i++) {
        const x = wrap(W*.44+Math.sin(i*12.813)*134+time*14-scroll*.31+42,W+84)-42;
        const y = sea-215+Math.cos(i*7.3)*46+Math.sin(time*.67+i)*11;
        const flap = Math.sin(time*3+i*8)*4-3;
        at(x,y,.6+i%4*.19,-.13);
        path([-11,flap,-5,-3,0,0,6,-4,12,flap-2,5,-2,0,2,-5,-1],p.night?'#ffcbb6':'#294156');
        c.restore();
      }
    }
    function tree(x,y,h,seed) {
      const rnd = random(seed);
      box(x-h*.035,y-h*.6,h*.07,h*.6,p.rock[0]);
      for (let i=0; i<4; i++) {
        const top=y-h*(1-i*.17), dy=h*(.38+.024*i), dx=h*(.11+.039*i);
        path([x,top,x-dx,top+dy,x,top+dy*.96,x+dx,top+dy],p.leaf[i%2]);
        path([x,top,x-dx,top+dy,x-dx*.45,top+dy*.82,x,top+dy*.92,x+dx*.26,top+dy*.53],p.leaf[1+(rnd()>.5)]);
      }
    }
    function house(x,y,s) {
      at(x,y,s);
      box(-25,-27,49,28,p.wall);
      box(5,-27,20,28,p.rock[2]);
      path([-31,-25,-13,-45,16,-45,30,-25],p.roof);
      path([-25,-25,-11,-42,4,-25],p.wall);
      path([-30,-24,-12,-45,5,-24],p.rock[0],3);
      box(9,-47,5,11,p.rock[1]);
      for(let i=0;i<4;i++) {
        box(-21+i*12,-19,5,8,p.night?'#ffe39e':p.rock[0]);
      }
      box(-11,-15,7,15,p.rock[0]);
      c.restore();
    }
    function tower(x,y,s) {
      at(x,y,s);
      const paper = p.night?'#eeb99d':'#fff2ca', dark = p.night?'#354361':'#465066';
      path([-20,0,-11,-96,11,-96,20,0],paper);
      for (const i of [1,3]) {
        const w = 20 - 1.8*i, y = -19*i;
        path([-w,y,1.8-w,y-19,w-1.8,y-19,w,y],p.roof);
      }
      path([5,-96,11,-96,20,0,2,0],'#25274669');
      box(-19,-100,38,5,dark);
      box(-14,-104,28,6,ink);
      path([-19,-104,-19,-111,19,-111,19,-104],dark,1.6);
      for(let i=-18;i<=18;i+=6) box(i,-111,1.3,11,dark);
      box(-10,-122,20,19,ink);
      box(-8,-120,16,13,'#ffe997');
      box(0,-120,1.7,13,dark);
      path([-15,-122,0,-136,15,-122],red);
      box(-15,-123,30,2,dark);
      box(-1,-144,2,10,dark);
      oval(0,-144,2,2,red);
      for(let i=0;i<2;i++) box(-6,-87+i*38,5,9,dark);
      box(-5,-15,10,15,dark);
      light(0,-114,28,'#ffe074',.72);
      if(p.night) {
        c.save();
        c.globalAlpha = .52+.44*Math.sin(time*.8);
        const beam=c.createLinearGradient(0,0,-340,0);
        beam.addColorStop(0,'#fff9a6c7');
        beam.addColorStop(1,'#ffe79500');
        path([0,-115,-340,-214,-340,-93],beam);
        c.restore();
      }
      c.restore();
    }
    function mill(x,y,s,phase) {
      at(x,y,s);
      const col=p.night?'#e6bfa9':'#fff5de';
      path([-7,0,-3,-94,3,-94,7,0],col);
      path([1,-92,3,-92,7,0,2,0],'#64728b');
      at(0,-94,1,time*.82+phase);
      for (let i=0;i<3;i++) {
        path([-2,0,-4,-25,1,-67,3,-31,2,0],col);
        path([1,-67,2,-55,0,-55],red);
        c.rotate(TAU/3);
      }
      oval(0,0,5,5,p.roof);
      c.restore();
      c.restore();
    }
    function island(x,y,s,kind,seed) {
      at(x,y,s);
      const rnd=random(seed);
      const [shade,mid,lit,edge] = p.rock;
      oval(0,4,173,10,'#132e4944');
      for (let i=0;i<32;i++) {
        const yy = rnd()*66;
        oval((rnd()+rnd()-1)*170,yy,rnd()*50,1+rnd()*2,'#1934494d');
      }
      path([-166,1,-143,-20,-122,-26,-105,-54,-74,-57,-27,-74,32,-67,59,-49,93,-40,117,-24,142,-22,160,0],shade);
      for(let i=-7;i<=7;i++) {
        const a=i*19, h=(1-Math.abs(i)/9)*(50+rnd()*22), f=rnd()*18;
        path([a-14,-h,a+5,-h-2,a+11,-h+f,a+6,0,a-10,-1],i%3===0?shade:mid);
        path([a-14,-h,a+5,-h-2,a-6,-h+8,a-13,-rnd()*h,a-18,-h*.54],a<40?lit:mid);
        path([a-16,-h+2,a+4,-h-3,a+12,-h+1,a-10,-h+5],edge);
        oval(a,-h-3,15,7,p.leaf[i%2?1:0]);
      }
      for(let i=0;i<16;i++) {
        const a=rnd()*216-108, h=64-Math.abs(a)*.35;
        tree(a,-h,24+rnd()*50,i*75+seed);
      }
      if (kind==='L') {
        tower(2,-64,1.08);
        house(-33,-61,.74);
      } else if (kind==='W') {
        mill(57,-42,.76,.6);
        mill(-21,-58,1.18,0);
      } else {
        house(-30,-59,.95);
        house(12,-62,1.13);
        if (kind==='H') {
          box(-80,-134,2,91,ink);
          path([-78,-134,-108,-127,-78,-123],red);
          path([-79,-120,-29,-96,37,-97,77,-110],ink,1);
          for(let i=0;i<10;i++) {
            const a=i*14;
            path([a-76,-117+Math.min(20,a*.48),a-70,-107+Math.min(20,a*.48),a-66,-114+Math.min(20,a*.48)],i%2?cream:red);
          }
        }
      }
      house(52,-37,.88);
      house(-76,-30,.68);
      for(let i=0;i<18;i++) {
        const a=rnd()*252-126;
        oval(a,-20-rnd()*12,rnd()*14+7,5+rnd()*8,p.leaf[i%3]);
      }
      for(let i=0;i<34;i++) {
        const a=rnd()*338-169, h=rnd()*(1-Math.abs(a)*.0038)*29;
        path([a-17,2,a-6,-h,a+10,-h*.84,a+17,1],shade);
        path([a-17,2,a-6,-h,a+10,-h*.84,a-6,-h*.62],mid);
        oval(a,2+rnd()*6,6+rnd()*20,1.2,cream+'a8');
      }
      c.restore();
    }
    function boat(x,y,velocity) {
      at(x,y);
      if (velocity>0) c.scale(-1,1);
      for(let i=0;i<14;i++) {
        const dx=wrap(time*89+i*27,350);
        oval(dx-100,52+i%5*4,6+i,1.6,'#f5ffe9bb');
      }
      path([-133,-4,138,-4,120,33,98,49,-106,49,-125,20],ink);
      path([-125,18,128,18,124,27,-119,27],red);
      path([-135,-8,139,-8,138,-1,-134,-1],cream);
      box(66,-57,50,50,p.wall);
      box(61,-61,58,8,p.roof);
      box(83,-86,14,25,ink);
      box(83,-82,14,8,red);
      box(112,-107,3,47,ink);
      path([112,-107,78,-100,112,-94],red);
      for(let i=0;i<3;i++) box(69+i*15,-48,10,16,p.night?'#ffe89d':ink);
      for(let i=0;i<6;i++) oval(i*33-90,8,5,5,p.wall);
      for(let i=0;i<7;i++) {
        const u=wrap(time*.6+i/7,1);
        oval(90+u*41,-88-u*71,6+u*16,5+u*12,'#fff5d933');
      }
      c.restore();
    }
    function envelope(x,y,s,angle=0) {
      at(x,y,s,angle);
      box(-13,-9,26,18,cream);
      path([-13,-9,0,2,13,-9],red,1.7);
      path([-13,9,-4,-1,0,2,4,-1,13,9],red,1.2);
      oval(0,1,2.8,2.8,red);
      c.restore();
    }
    function badge(x,y,r,col) {
      oval(x,y+2,r+2,r+2,'#17364a58');
      oval(x,y,r+2,r+2,cream);
      oval(x,y,r,r,col);
    }
    function stopScene(f,stop,i) {
      const dx=offset(stop,f.t,f.route.speed), x=planeX+dx, y=stop.y;
      if(x < -218 || x>W+420) return;
      const r=f.route.radius, active=f.target===stop, locked=active && f.guide?.cue;
      const done=stop.result!=='waiting';
      const color=done ? (stop.result==='miss'?'#5e5360':'#138a78') : locked?'#087e66':red;
      if(stop.boat) boat(x,y,stop.boat);
      else {
        island(x-205,y+38,1,stop.kind,614+i*4);
        box(x-142,y+2,225,13,p.rock[0]);
        for(let j=-3;j<3;j++) {
          box(x+j*39-5,y+8,11,33,p.rock[0]);
          path([x+j*39-5,y+28,x+j*39-26,y+11],p.rock[1],6);
          oval(x+j*39+1,y+41,18,2,'#fff5d78c');
        }
      }
      if (locked) {
        light(x,y-15,120,jade,.62);
        box(x-r,y-5,r*2,23,cream);
      }
      box(x-r,y-2,r*2,14,color);
      for(let a=0;a<r*2-12;a+=18) path([x-r+a,y+11,x-r+a+8,y-1,x-r+a+14,y-1,x-r+a+6,y+11],cream);
      for(const sign of [-1,1]) {
        const xx = x+sign*r;
        box(xx-3,y-25,6,39,ink);
        badge(xx,y-27,5,locked?jade:color);
      }
      const yy = y - 64 + (done?0:Math.sin(time*4)*4);
      if (!done) path([x-10,yy+20,x,yy+35,x+10,yy+20],cream);
      badge(x,yy,22,color);
      if(!done && f.challenge && !stop.stamped) stamp(x,yy,.86);
      else if(!done) envelope(x,yy,1.12);
      else if(stop.result==='miss') {
        path([x-7,yy-7,x+7,yy+7],cream,3);
        path([x+7,yy-7,x-7,yy+7],cream,3);
      } else path([x-10,yy,x-3,yy+8,x+12,yy-8],cream,4);
    }
    function plane(x,y,s,pitch) {
      const maroon='#8b2730', vermilion='#ec422c', orange='#ff8051', gold='#ffd265', dark='#283b4b';
      at(x,y,s,pitch);
      c.lineJoin='round';
      c.lineCap='round';
      // Twin floats and landing struts.
      for (let n=0;n<2;n++) {
        at(n?0:-8,n?0:-8);
        path([-24,11,-16,41,19,11,30,40],ink,2.8);
        path([-25,15,30,41],ink,1.4);
        path([-43,37,36,37,59,31,54,40,40,46,13,48,-26,45,-42,41],ink);
        path([-42,37,37,37,59,31,49,38,30,41,-33,40],n?cream:'#92a6ab');
        path([-36,39,31,39,51,36,44,40,30,42,-28,41],vermilion);
        c.restore();
      }
      // The far wing, tail and rudder are behind the pilot.
      path([-18,-6,13,-30,54,-29,57,-26,32,-4],maroon);
      path([-17,-8,13,-30,54,-29,29,-12],vermilion);
      path([24,-29,35,-29,17,-14,6,-14],cream);
      path([-70,2,-82,-32,-80,-37,-64,-36,-37,-5],maroon);
      path([-69,-2,-81,-32,-79,-36,-65,-35,-38,-5],vermilion);
      path([-78,-24,-56,-24,-50,-17,-75,-17],cream);
      path([-43,-6,-55,-19,-42,-18,-20,-7],maroon);
      path([-76,-34,-68,-5],'#8c2332',.9);
      // Scarf streams with the slipstream.
      for(let n=0;n<2;n++) {
        const strip=[];
        for (let j=0;j<=30;j++) {
          const u = j/30, yy=-18-u*(n?1:5)+Math.sin(13*u+time*7+n)*u*3;
          strip.push(-9-u*(n?33:47),yy);
        }
        path(strip,n?maroon:'#fc592e',n?2.6:4.1);
      }
      oval(-1,-14,12,11,dark);
      oval(0,-23,10.6,11,ink);
      oval(-1,-24,9.6,9.5,'#683c31');
      oval(2,-22,8,8,'#ffbc75');
      path([-10,-24,-6,-31,2,-34,9,-27,0,-26,-5,-17,-11,-20],dark);
      path([-9,-26,7,-27],gold,2.3);
      oval(-4,-21,4,5,ink);
      oval(-4,-21,2.5,3.5,'#bd6540');
      oval(6,-26,6,4.7,ink,-.1);
      oval(7,-26,4.6,3.1,'#84cfdd',-.1);
      path([7,-29,5,-25],cream,1.5);
      oval(9,-21,2.6,1.8,'#ff9958');
      path([-8,-15,4,-14],red,4);
      path([10,-8,17,-25,24,-22,29,-6],'#b4e9ea');
      path([13,-12,18,-25,23,-22,28,-8],ink,1.6);
      path([17,-18,21,-21],cream,1.7);
      // Tapered fuselage with a long cream racing stripe.
      c.fillStyle=maroon;
      c.beginPath();
      c.moveTo(-73,-8);
      c.bezierCurveTo(-33,-6,-6,-10,19,-13);
      c.bezierCurveTo(35,-20,51,-19,57,-15);
      c.lineTo(57,14);
      c.bezierCurveTo(39,31,-8,19,-73,2);
      c.fill();
      c.fillStyle=vermilion;
      c.beginPath();
      c.moveTo(-71,-8);
      c.lineTo(-21,-9);
      c.lineTo(23,-15);
      c.quadraticCurveTo(43,-22,55,-14);
      c.lineTo(54,11);
      c.quadraticCurveTo(33,24,-71,0);
      c.fill();
      path([-68,-8,-22,-10,21,-16,39,-18,51,-16,28,-13,-10,-7],orange);
      path([-65,-2,-22,-1,43,-5,43,1,-20,3],cream);
      path([-69,-4,-86,4,-87,7,-67,7,-50,0],maroon);
      path([-70,-5,-87,4,-64,3,-48,-3],red);
      text('13',-35,-4,9,cream,900);
      // Engine cowling, exhaust, spinner and blurred propeller.
      path([37,-17,52,-17,62,-11,62,10,54,16,37,17],maroon);
      path([38,-17,52,-17,61,-11,61,5,50,12,38,11],vermilion);
      path([38,-17,53,-17,59,-12,38,-12],orange);
      box(37,-17,4,33,cream);
      for(let i=0;i<4;i++) box(44+i*3.3,-7,1.6,9,dark);
      path([42,13,34,18,28,18],ink,3);
      oval(60,0,4.3,13,ink);
      oval(66,0,10,38,'#fffaeb3b',-.02);
      const spin=Math.sin(time*48);
      oval(66,0,2.7,Math.abs(spin)*36+1,'#183442a1',Math.cos(time*48)*.21);
      oval(66,0,1.4,36,'#fff0bb77');
      oval(66,-1,8,6,maroon);
      oval(67,-2,7,4.5,gold);
      // Near wing hides the bottom of the insignia, not the pilot.
      path([-2,4,-46,28,-45,32,4,32,29,10,26,5],maroon);
      path([-2,2,-47,27,-45,29,2,28,28,5,26,3],vermilion);
      path([-31,18,9,19,3,25,-41,24],cream);
      path([-44,26,-2,2,25,3,1,6],orange);
      path([12,5,-18,27],maroon,.9);
      path([0,7,-13,15],maroon,.9);
      envelope(17,-6,.69,-.08);
      c.restore();
    }

    function stamp(x,y,scale) {
      at(x,y,scale,Math.sin(time*2+x*.002)*.11);
      box(-14,-17,28,35,cream);
      for(let i=0;i<6;i++) {
        for(const dir of [-1,1]) {
          oval(dir*14,-14+5.6*i,1.8,2,cream);
          oval(-11+i*4.4,dir*17,1.7,2,cream);
        }
      }
      box(-11,-14,22,28,'#ce7227');
      box(-10,-13,20,26,'#ffb224');
      const star = [];
      for(let i=0;i<10;i++) {
        const a=TAU*i/10-Math.PI*.5,r=i%2?4.9:10;
        star.push(r*Math.cos(a),r*Math.sin(a));
      }
      path(star,cream);
      c.restore();
    }
    function label(x,y,w,col,word,size=17) {
      c.beginPath();
      c.roundRect(x-w/2,y-17,w,34,17);
      c.fillStyle=col;
      c.fill();
      text(word,x,y,size,cream);
    }
    function guidance(f) {
      const g=f.guide, target=f.target, parcel=f.parcel;
      if (parcel) {
        const t=f.t-parcel.start;
        for (let i=6;i>0;i--) {
          const q=t-i*.033;
          if(q<0) continue;
          const pos=point(parcel,q);
          oval(planeX+pos.x-f.route.speed*t,pos.y,4-i*.38,4-i*.38,cream+'ab');
        }
        const pos=point(parcel,t);
        at(planeX+pos.x-f.route.speed*t,pos.y,1,t*3.8);
        box(-18,-13,36,26,ink);
        envelope(0,0,1.25);
        c.restore();
      } else if(g) {
        const alpha=clamp((570-g.distance)/120,0,1);
        if (alpha<=0) return;
        c.save();
        c.globalAlpha=alpha;
        const col=g.cue?jade:cream;
        for(let i=0;i<18;i++) {
          const t=g.duration*(i+wrap(time*3.4,1))/18;
          const pos=point(g,t), x=planeX+pos.x;
          oval(x,pos.y,4.2,4.2,'#122d436b');
          oval(x,pos.y,2.9,2.9,col);
        }
        const x=planeX+g.x, y=target.y;
        if (target.boat) {
          const from=planeX+g.distance, to=from+target.boat*g.duration;
          const r=f.route.radius, dir=Math.sign(target.boat);
          // The deck will be here when the letter reaches it.
          c.setLineDash([5,4]);
          path([to-r,y+16,to-r,y-11,to+r,y-11,to+r,y+16],col,2.6);
          c.setLineDash([]);
          path([from,y+24,to,y+24],col,2.5);
          path([to-dir*7,y+18,to,y+24,to-dir*7,y+30],col,2.5);
        }
        oval(x,y,17,8.8,ink);
        oval(x,y,14,6.3,col);
        oval(x,y,8,3.6,ink);
        const high = f.y+pad<166;
        const tx = high ? planeX+146 : planeX, ty = high ? f.y : f.y-62;
        if(g.cue) label(tx,ty,112,'#087962',g.perfect?'正中！投信':'现在投信');
        else if(!f.challenge && g.ready && g.error>f.route.radius) label(tx,ty,102,ink,'已飞过');
        c.restore();
      }
    }
    // A small pod surfaces on every third consecutive delivery.
    function dolphins(age) {
      for(let i=0;i<3;i++) {
        const u=(age-i*.37)/1.24;
        if(u<0 || u>1.38) continue;
        const s=1-i*.12;
        const base=615+(H-720)*.18+17*i;
        const start=W*.42-59*i;
        const travel=246*s;
        const x=start+travel*u;
        const y=base+18-326*s*u*(1-u);
        const color=p.night?'#112747':'#144760';
        if(u<1) {
          c.save();
          c.beginPath();
          c.rect(0,0,W,base);
          c.clip();
          at(x,y,s,Math.atan2(326*s*(2*u-1),travel));
          path([-19,-2,-10,-19,1,-9],color);
          path([-27,4,-44,-3,-37,6,-39,15,-25,9],color);
          c.beginPath();
          c.moveTo(-35,9);
          c.bezierCurveTo(-18,-15,16,-19,23,-5);
          c.lineTo(34,-3);
          c.bezierCurveTo(31,2,16,7,-2,6);
          c.quadraticCurveTo(-18,3,-35,9);
          c.fillStyle=color;
          c.fill();
          path([-15,4,9,2,29,-1,17,5,0,6],p.night?'#659bac':'#99dadd');
          path([8,0,-7,15,-2,1],color);
          oval(16,-5,1.4,1.4,cream);
          c.restore();
          c.restore();
        }
        for(const t of [0,.89]) {
          const v=(u-t)*2;
          if(v<0 || v>1) continue;
          const xx=start+t*travel;
          c.globalAlpha=1-v;
          oval(xx,base,9+v*47,2.6,cream);
          for(let k=0;k<11;k++) {
            oval(xx+(k-5)*9*v,base-(33+k*7)*v*(1-v),2,3,cream);
          }
          c.globalAlpha=1;
        }
      }
    }
    function gameplay(f,fx) {
      c.save();
      c.translate(0,pad);
      f.stops.forEach((stop,i)=>stopScene(f,stop,i));
      for(const st of f.stamps) {
        const x=planeX+(st.time-f.t)*f.route.speed;
        if(st.taken || x< -22 || x>W+22) continue;
        light(x,st.y,33,'#ffcc44',.39);
        stamp(x,st.y,.96);
      }
      guidance(f);
      for(const e of fx) {
        const age = f.t-e.t;
        if(e.type==='pod') { dolphins(age); continue; }
        const x = e.x - f.route.speed*age, y=e.y;
        if(e.type==='trail') {
          oval(x,y,1.5+age*5,1.5+age*5,'rgba(255,250,226,'+Math.max(0,.53-age*.67)+')');
          continue;
        }
        if (age>1.25) continue;
        c.globalAlpha=clamp((1.25-age)*3,0,1);
        if(e.word) label(Math.max(85,x+48),y-70-age*50,154,e.color,e.word,18);
        for(let i=0;i<13;i++) {
          const a=i*2.62,r=(i*29)%97+42;
          if(age>.75) break;
          const u=x+Math.cos(a)*r*age,v=y+Math.sin(a)*r*age-180*age+265*age**2;
          at(u,v,1,age*i);
          box(-3,-3,6,9,[cream,'#ffc045',e.color][i%3]);
          c.restore();
        }
        c.globalAlpha=1;
      }
      plane(planeX,f.y,.87,clamp(f.vy*.00135,-.32,.32));
      c.restore();
    }
    function postcardScene(mobile) {
      const x=W*(mobile ? .53 : .703), y=H*(mobile ? .422 : .345);
      const size=mobile?Math.min(2.16,W/316):Math.min(2.92,W/540);
      c.save();
      c.globalAlpha=.82;
      c.setLineDash([9,10]);
      c.strokeStyle='#fff8dc';
      c.lineWidth=3.6;
      c.beginPath();
      c.moveTo(-12,y+156);
      c.bezierCurveTo(x*.31,y+109,x*.34,y+281,x*.54,y+113);
      c.bezierCurveTo(x*.71,y-42,x*.34,y+74,x*.56,y+79);
      c.quadraticCurveTo(x*.73,y+74,x-40*size,y);
      c.stroke();
      c.restore();
      const viewScale=mobile?1.06:1.16;
      island(W*(mobile ? .80 : .855),sea+96,viewScale,route===1?'W':'L',123);
      island(mobile?-26:W*.09,sea+65,.65,'V',48);
      plane(x+Math.cos(time*.63)*7,y+Math.sin(time*1.4)*8,size,-.085+.027*Math.cos(time*1.3));
    }

    function render({ index, seconds, flight=null, fx=[] }) {
      const width=canvas.width,height=canvas.height;
      unit=Math.min(width/680,height/720);
      W=width/unit;
      H=height/unit;
      const mobile=W<=900;
      pad=(H-720)*.42;
      sea=452+pad;
      planeX=clamp(W*.208,128,330);
      route=index; p=palettes[index]; time=seconds;
      sunX=W*(flight ? .70 : mobile ? .28 : .52);
      sunY=sea-(route===0?76:route===1?238:169);
      prepare();
      c.setTransform(unit,0,0,unit,0,0);
      c.lineJoin='round';
      sky(flight ? flight.t*flight.route.speed : time*7);
      if(flight) gameplay(flight,fx);
      else postcardScene(mobile);
      c.setTransform(1,0,0,1,0,0);
      c.fillStyle=c.createPattern(grain,'repeat');
      c.fillRect(0,0,width,height);
      return { W, H, pad, planeX };
    }
    return { render };
  }
  return { create };
})();
