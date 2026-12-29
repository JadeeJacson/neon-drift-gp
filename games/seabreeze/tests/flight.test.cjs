const test = require('node:test');
const assert = require('node:assert/strict');
const { routes, dailyRoute, Flight, HIGH, LOW, offset, point } = require('../flight.js');

function fly(index, steer, challenge=false, daily=null) {
  const f = new Flight(index,challenge,daily);
  for (let i=0; i<3600 && !f.finished; i++) {
    steer(f);
    f.advance(1/60);
  }
  assert.equal(f.finished, true, 'must return to the post office within one minute');
  assert.equal(f.next, f.stops.length);
  assert.ok(f.stops.every(s=>s.result!=='waiting'));
  assert.equal(f.parcel, null);
  return f;
}

test('the daily route is shared by UTC date and changes at midnight', () => {
  const east = dailyRoute(new Date('2027-01-02T07:59:59+08:00'));
  const west = dailyRoute(new Date('2027-01-01T15:59:59-08:00'));
  const next = dailyRoute(new Date('2027-01-02T00:00:00Z'));
  assert.deepEqual(east, west);
  assert.equal(east.day, '2027-01-01');
  assert.equal(next.day, '2027-01-02');
  assert.notDeepEqual(east.route.course, next.route.course);
});

test('a year of daily courses permits all deliveries and three stars', () => {
  const firstDay = Date.UTC(2027, 0, 1);
  for (let i=0; i<365; i++) {
    const daily = dailyRoute(new Date(firstDay + i * 86400000));
    const f = fly(daily.index, flight => {
      const nextStamp = flight.stamps.find(stamp => !stamp.taken && stamp.time >= flight.t);
      if (nextStamp) flight.goal = nextStamp.y;
      const guide = flight.guide;
      if (guide?.ready && Math.abs(guide.error) <= 3) flight.drop();
    }, false, daily);
    assert.equal(f.challenge, true);
    assert.equal(f.stops.filter(stop => stop.boat).length, 2);
    assert.equal(f.delivered, 8, daily.day);
    assert.equal(f.stars, 3, daily.day);
  }
});

for (const [index, route] of routes.entries()) {
  test(route.name+' registered mail remains winnable without aim cues or slowdown', () => {
    const f=fly(index,f=>{
      const next=f.stamps.find(s=>!s.taken && s.time>=f.t);
      if(next) f.goal=next.y;
      if (!f.guide) return;
      assert.equal(f.guide.cue,false);
      if(Math.abs(f.guide.error)<3) assert.equal(f.drop(),true);
    },true);
    assert.equal(f.perfect,route.course.length);
    assert.equal(f.collected,f.stamps.length);
    assert.equal(f.stars,3);
    assert.equal(f.route.radius,Math.round(route.radius*.8));
    assert.equal(new Flight(index).route.radius,route.radius);
  });
  test(route.name+' can be completed with all stamps and every drop centered', () => {
    const f=fly(index,f=>{
      const next = f.stamps.find(s=>!s.taken && s.time>=f.t);
      if(next) f.goal=next.y;
      const g=f.guide;
      if (!g || Math.abs(g.error)>3) return;
      assert.ok(g.ready && g.hit && g.perfect);
      assert.equal(f.drop(),true);
      assert.equal(f.drop(),false,'one letter for each stop');
    });
    const n=route.course.length;
    assert.equal(f.delivered,n);
    assert.equal(f.bestCombo,n);
    assert.equal(f.perfect,n);
    assert.equal(f.collected,n*3);
    assert.equal(f.stars,3);
    assert.equal(f.score, n*(180+75)+20*Array.from({length:n},(_,i)=>Math.min(5,i)).reduce((a,b)=>a+b));
  });

  test(route.name+' idle flight counts each unserved stop once', () => {
    const f=fly(index,()=>{});
    assert.equal(f.events.filter(e=>e.type==='miss').length,f.stops.length);
    assert.equal(f.delivered,0);
    assert.equal(f.stars,0);
    assert.equal(f.score,f.collected*25);
    assert.equal(f.drop(),false);
    const t=f.t;
    f.advance(1);
    assert.equal(f.t,t);
  });

  test(route.name+' landing prediction accounts for wind, ascent and receiver motion', () => {
    for(const height of [HIGH,258,LOW]) {
      for(const vy of [-250,0,250]) {
        const f=new Flight(index);
        for(const [i,stop] of f.stops.entries()) {
          f.next=i;
          f.t=stop.eta-1;
          f.y=height;
          f.vy=vy;
          const {duration}=f.guide;
          assert.ok(duration>0 && duration<2);
          for (const error of [-route.radius-1,-route.radius+1,0,route.radius-1,route.radius+1]) {
            f.t+=(error-f.guide.error)/(route.speed-stop.boat);
            const g=f.guide, land=point(g,duration);
            const projected=land.x-route.speed*duration;
            const receiver=offset(stop,f.t+duration,route.speed);
            assert.ok(Math.abs(land.y-stop.y)<1e-8);
            assert.ok(Math.abs(projected-receiver-error)<1e-8);
            assert.equal(g.hit,Math.abs(error)<route.radius);
            assert.equal(g.perfect,error===0);
          }
        }
      }
    }
  });
}

test('postage belongs to one stop, skipped groups break the combo and allow recovery', () => {
  const f=new Flight(0,true);
  f.advance(4.6);
  assert.ok(Math.abs(f.t-4.6)<1e-8);
  assert.equal(f.collected,3);
  assert.equal(f.drop(),true);
  f.advance(1);
  assert.equal(f.combo,1);
  assert.equal(f.needsStamp,true);
  f.advance(f.target.stampDeadline-f.t-.02);
  assert.equal(f.drop(),false);
  assert.equal(f.guide,null);
  f.advance(.04);
  assert.equal(f.events.at(-1).noStamp,true);
  assert.equal(f.next,2);
  assert.equal(f.combo,0);
  f.goal=f.route.heights[2];
  f.advance(f.target.eta-f.t-.67);
  assert.ok(f.guide.hit && f.drop());
  f.advance(1);
  assert.equal(f.delivered,2);
});

test('premature and late attempts are distinguishable, a miss resets the combo', () => {
  const f=new Flight(1);
  assert.equal(f.drop(),false);
  f.advance(5.35-.8);
  assert.equal(f.drop(),true);
  f.advance(1);
  assert.equal(f.combo,1);
  f.advance(2.32);
  assert.ok(f.guide.ready && !f.guide.hit);
  f.drop();
  f.advance(1);
  assert.equal(f.combo,0);
  assert.ok(f.events.at(-1).error<0);
  f.advance(f.target.eta-f.t);
  assert.ok(f.guide.ready && !f.guide.hit);
  f.drop();
  f.advance(1);
  assert.ok(f.events.at(-1).error>0);
  assert.equal(f.bestCombo,1);
});

test('fixed simulation step is stable across refresh rates and altitude bounds', () => {
  const run=hz=>{
    const f=new Flight(0);
    for(const dir of [1,0,-1,0]) {
      for(let i=0;i<3*hz;i++) f.advance(1/hz,dir);
      if(dir) assert.ok(Math.abs(f.y-(dir===1?LOW:HIGH))<.01);
    }
    return [f.y,f.t,f.score,f.next];
  };
  assert.deepEqual(run(30),run(144));
});

test('star thresholds are based on deliveries and stamps, independent of score', () => {
  const f=new Flight(0);
  for(const [delivered,collected,expected] of [[2,21,0],[3,0,1],[5,0,2],[7,10,2],[7,11,3]]) {
    f.delivered=delivered;
    f.collected=collected;
    assert.equal(f.stars,expected);
  }
});
