/* The simulation has no dependency on the DOM or on the frame rate. */
const Airmail = (() => {
  'use strict';

  const routes = [
    { name: '橘子海', time: '17:45', title: '晚霞', note: '静风 · 投递时自动减速',
      speed: 174, radius: 65, interval: 4.85, winds: [0], course: 'LHVHLVH',
      heights: [245, 158, 315, 202, 340, 152, 250] },
    { name: '薄荷群岛', time: '09:20', title: '晴空', note: '变风 · 留意落点偏移',
      speed: 202, radius: 58, interval: 4.45, winds: [56, -70, -46, 72, 50, -80], course: 'WHLVWHVLW',
      heights: [278, 142, 338, 176, 302, 192, 352, 136, 280] },
    { name: '月牙港', time: '21:10', title: '星夜', note: '夜航 · 渔船会移动',
      speed: 228, radius: 53, interval: 3.95, winds: [62, -68, 82, -62, -78], course: 'LHBLBVHBWBL',
      heights: [197, 355, 134, 278, 178, 347, 164, 323, 195, 362, 145] }
  ];
  const places = {
    L: ['灯塔', '灯塔亮起来的时候，正好读完了你的信。'],
    V: ['渔村', '猫在窗台等了半天，原来它也在等你。'],
    H: ['码头', '靠岸的第一件事，就是去码头看看信箱。'],
    W: ['风车岛', '风吹得信纸翻了页，夹着的花还在。'],
    B: ['渔船', '甲板上溅了点浪花，信倒是干干的。']
  };
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const STEP = 1 / 120;
  const GRAVITY = 612;
  const LOW = 378, HIGH = 119;
  const offset = (stop, t, speed) => (stop.eta - t) * (speed - stop.boat);

  function dailyRoute(now = new Date()) {
    // UTC makes the route and postcard date agree across time zones.
    const day = now.toISOString().slice(0, 10);
    const dayNumber = Math.floor(now.getTime() / 86400000);
    const index = ((dayNumber % routes.length) + routes.length) % routes.length;
    let seed = dayNumber;
    function pick(size) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return Math.floor(seed / 4294967296 * size);
    }

    const course = [...'LHVWLHBB'];
    for (let i = course.length - 1; i > 0; i--) {
      const j = pick(i + 1);
      [course[i], course[j]] = [course[j], course[i]];
    }
    const winds = Array.from(course, (_, i) => (i % 2 ? -1 : 1) * (22 + pick(53)));
    const heights = Array.from(course, (_, i) => 155 + (i % 3) * 73 + pick(57));
    const route = {
      ...routes[index], course: course.join(''), winds, heights,
      speed: 190 + pick(31), radius: 61, interval: 4.65
    };
    return { day, index, route };
  }

  // Positions along the arc are measured from the release point in the world.
  // The camera and any receiving boat keep moving during the fall.
  function point(arc, seconds) {
    return {
      x: arc.vx * seconds + 0.5 * arc.wind * seconds * seconds,
      y: arc.y + arc.vy * seconds + 0.5 * GRAVITY * seconds * seconds
    };
  }
  function aim(flight, stop) {
    const { speed, radius } = flight.route;
    const y = flight.y + 27, vy = 24 + flight.vy * .38;
    const duration = (Math.sqrt(vy * vy + 2 * GRAVITY * (stop.y - y)) - vy) / GRAVITY;
    const arc = { y, vy, vx: speed * .88, wind: stop.wind, duration };
    const x = point(arc, duration).x;
    const distance = offset(stop, flight.t, speed);
    const error = x - (distance + duration * stop.boat);
    const hit = Math.abs(error) <= radius;
    return { ...arc, x, distance, error, hit, cue: hit && !flight.challenge,
      perfect: Math.abs(error) <= radius * .38, ready: distance < 435 };
  }

  class Flight {
    constructor(index, challenge = false, daily = null) {
      this.index = daily?.index ?? index;
      this.daily = daily;
      this.challenge = challenge || !!daily;
      const route = daily?.route ?? routes[index];
      this.route = this.challenge ? { ...route, radius: Math.round(route.radius * .8) } : route;
      this.t = this.remainder = this.score = this.combo = this.bestCombo = 0;
      this.delivered = this.perfect = this.collected = this.next = this.vy = 0;
      this.y = this.goal = 245;
      this.parcel = null;
      this.finished = false;
      this.events = [];
      this.stamps = [];
      const { course, interval, winds, heights } = this.route;
      this.stops = [...course].map((kind, i) => {
        const eta = 5.35 + i * interval;
        const boat = kind === 'B' ? (i % 3 === 1 ? 46 : -40) : 0;
        const stop = { kind, eta, boat, y: kind === 'B' ? 550 : (i % 2 ? 513 : 530),
          wind: winds[i % winds.length], result: 'waiting', stamped: false };
        for (let n = -1; n <= 1; n++) {
          this.stamps.push({ stop, time: eta - 2.65 + n * .42, y: heights[i] - 17 + 17 * n * n, taken: false });
        }
        stop.stampDeadline = this.stamps.at(-1).time + 42 / this.route.speed;
        return stop;
      });
      this.endTime = this.stops.at(-1).eta + 2.3;
    }
    get target() { return this.stops[this.next]; }
    get needsStamp() { return this.challenge && !!this.target && !this.target.stamped; }
    get guide() { return this.target && !this.parcel && !this.needsStamp ? aim(this, this.target) : null; }
    get stars() {
      const fraction = this.delivered / this.stops.length;
      if (fraction === 1 && this.collected >= Math.ceil(this.stamps.length / 2)) return 3;
      return fraction >= .7 ? 2 : fraction >= .4 ? 1 : 0;
    }
    drop() {
      const g = this.guide;
      if (!g?.ready || this.finished) return false;
      this.parcel = { ...g, start: this.t };
      this.events.push({ type: 'drop' });
      return true;
    }
    settle(parcel) {
      const stop = this.target;
      const hit = parcel?.hit;
      const result = !hit ? 'miss' : parcel.perfect ? 'perfect' : 'hit';
      const points = hit ? (parcel.perfect ? 180 : 100) + 20 * Math.min(this.combo, 5) : 0;
      stop.result = result;
      if (hit) {
        this.delivered++;
        this.combo++;
        this.bestCombo = Math.max(this.combo, this.bestCombo);
        if (parcel.perfect) this.perfect++;
        this.score += points;
      } else this.combo = 0;
      this.events.push({ type: result, stop, points, error: parcel?.error, noStamp: this.needsStamp });
      this.parcel = null;
      this.next++;
    }
    tick(direction) {
      const { speed } = this.route;
      const stop = this.target;
      const guide = !this.challenge && this.index === 0 && this.guide;
      const dt = guide && guide.error >= -112 && guide.error < 80 ? STEP * .60 : STEP;
      this.t += dt;
      if (direction) this.goal = clamp(this.goal + direction * 245 * dt, HIGH, LOW);
      // Critically damp the pitch input; the parcel inherits part of the climb.
      this.vy += (100 * (this.goal - this.y) - 20 * this.vy) * dt;
      this.vy = clamp(this.vy, -300, 300);
      this.y = clamp(this.y + this.vy * dt, HIGH, LOW);
      for (const stamp of this.stamps) {
        if (stamp.taken) continue;
        const dx = (stamp.time - this.t) * speed;
        if (dx * dx + (stamp.y - this.y) ** 2 > 42 ** 2) continue;
        stamp.taken = true;
        stamp.stop.stamped = true;
        this.collected++;
        this.score += 25;
        this.events.push({ type: 'stamp', stamp });
      }
      if (this.parcel) {
        if (this.t >= this.parcel.start + this.parcel.duration) this.settle(this.parcel);
      } else if (this.needsStamp && this.t > stop.stampDeadline) {
        this.settle(null);
      } else if (stop && offset(stop, this.t, speed) < -this.route.radius) {
        this.settle(null);
      }
      if (this.t >= this.endTime && !this.target) this.finished = true;
    }
    advance(seconds, direction = 0) {
      this.remainder += seconds;
      while (this.remainder + 1e-10 >= STEP && !this.finished) {
        this.remainder -= STEP;
        this.tick(direction);
      }
    }
  }

  return { routes, dailyRoute, places, Flight, point, offset, clamp, LOW, HIGH };
})();
if (typeof module !== 'undefined') module.exports = Airmail;
