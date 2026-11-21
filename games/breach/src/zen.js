/* =====================================================================
 * BREACH 0.9.0 · ZEN 解压模式
 * ---------------------------------------------------------------------
 * 注入点：build.py 把本文件拼进 game.js IIFE 内部末尾（window.BREACH
 * 注册代码之后），因此可以直接引用 IIFE 内部符号。
 *
 * 依赖的内部符号（minified，冻结于 0.8.2 构建产物，勿改名）：
 *   ch  = setPreset        Gr  = reset           Hr = explode(向量,kind)
 *   O   = 世界坐标向量类    ph  = 单步(1/60)      Nm = metrics()
 *   Ie  = 暂停标志          bt  = three.js 相机   it = getElementById
 *   dS  = stats()          applyPerfLabFromUI  = 应用 PERF LAB 开关
 *   Jo  = qa 桥标志（仅用于避免重复注册 window.BREACH）
 *
 * 性能纪律：
 *   - 每帧循环零分配（相机控制预分配数值，不建对象）
 *   - DOM 更新按阶段节流（boom 阶段只动相机与倒计时）
 *   - 引爆结算自动启用废墟治理 bury=gone（实测对象数 −35%+）
 *   - 成绩单 canvas 按需绘制，绘制后释放
 * ===================================================================== */
(() => {
  "use strict";
  if (window.BREACH_ZEN) return; // 防重复注入

  /* ---------- 0) 无 qa 时补注册 window.BREACH（QA/脚本接口，无害） ---------- */
  if (!window.BREACH) {
    window.BREACH = {
      world: () => ee, solverModel: () => oe, enterBuilding: fh,
      walker: () => je.snapshot(), stats: dS, reset: Gr,
      step: s => { for (let t = 0; t < s; t++) ph(1 / 60); },
      explode: (s, t, e, n = "rpg") => Hr(new O(s, t, e), n),
      camera: (s, t, e, n = 0, i = 13, r = 0) => { bt.position.set(s, t, e); bt.lookAt(n, i, r); },
      pause: s => { Ie = s; }, setQuality: s => { Ii = s; dh(); },
      setPreset: ch, demo: yd, events: () => Ke.snapshot(), snapshot: () => oe.snapshot(),
      recipe: () => fe, setPark: v => (ai.parkDelay = v, ai.parkDelay),
      setBudgetCap: v => (ai.activeBudget = v, ai.activeBudget),
      perfLab: () => ({ bury: perfLab.bury, buryDelay: perfLab.buryDelay, budget: ai.activeBudget }),
      setPerfLab: (sel, val) => (it(sel).value = String(val), applyPerfLabFromUI(), it(sel).value),
      bury: () => ({ gone: Zt.filter(x => x.gone).length, visible: Zt.filter(x => x.mesh.visible).length, parked: parkedCount }),
      topple: () => ({ runs: topo.runs.map(r => ({ building: r.building, theta: +r.theta.toFixed(3) })), total: topo.seq }),
      metrics: Nm, render: () => (zr.render(), { drawCalls: tn.info.render.calls, fps: Math.round(ad) }),
      // ---- zen 附加 ----
      zen: () => ZEN.state
    };
  }
  const B = window.BREACH;

  /* ---------- 1) 场景剧本（生活化命名 + 官方配方坐标起步） ---------- */
  // plan 数组：[x, y, z, kind, at]（at = 引爆序列延迟秒；zen 运行时逐点 explode）
  // 剧本经 qa/zen-tune.cjs 批量标定（12s 模拟破坏率）：rc t7=67% / clocktower=100% /
  // parking t4=45% / chimney t2=98% / bridge t2=44%。单侧剪切 > 对称布点（对称仅 15%）。
  const SCENES = [
    {
      id: "rc", emoji: "🏫", name: "周一早八教学楼", tag: "核心筒框架 · 单侧剪切",
      line: "第一节高数，夺命连环点名。剪断一层楼，剩下的交给重力。",
      cam: { pos: [26, 20, 26], look: [0, 8, 0], orbitR: 34, orbitH: 14, orbitT: 9 },
      plan: [[-5, 2.5, -5, "charge", 0], [-5, 6, -5, "charge", 0.3], [-5, 9.5, -5, "charge", 0.6], [-5, 13, -5, "charge", 0.9], [-5.4, 17.1, -5.4, "rpg", 1.2], [4, 14, 4, "rpg", 1.6]]
    },
    {
      id: "clocktower", emoji: "🕐", name: "迟到钟楼", tag: "砖石高塔 · 原地坐塌",
      line: "上一次准时，是它塌下来的那一天。",
      cam: { pos: [24, 26, 24], look: [0, 12, 0], orbitR: 30, orbitH: 12, orbitT: 9 },
      plan: [[0, 3, -1.2, "charge", 0], [1.2, 6, 0, "charge", 0.4], [0, 9, 1.2, "charge", 0.8], [0, 14.7, -1.24, "rpg", 1.2]]
    },
    {
      id: "parking", emoji: "🅿️", name: "晚高峰停车楼", tag: "无梁楼盖 · 层层坐塌",
      line: "找了四十分钟车位。这栋楼，你值得拥有。",
      cam: { pos: [28, 18, 28], look: [0, 9, 0], orbitR: 32, orbitH: 11, orbitT: 9 },
      plan: [[-11, 1.5, -8, "charge", 0], [-11, 1.5, -2, "charge", 0.3], [-11, 1.5, 4, "charge", 0.6], [-4, 1.5, 0, "charge", 0.9], [2, 1.5, 6, "charge", 1.2], [-11.34, 7.75, -8.4, "rpg", 1.6]]
    },
    {
      id: "chimney", emoji: "🏭", name: "画饼工厂大烟囱", tag: "薄壁高耸 · 一折到底",
      line: "饼吃完了，囱也别留。",
      cam: { pos: [22, 24, 22], look: [0, 14, 0], orbitR: 26, orbitH: 12, orbitT: 8 },
      plan: [[0.8, 3, 0.3, "charge", 0], [0.8, 5, 0.3, "charge", 0.4], [0, 12, -0.6, "rpg", 0.9]]
    },
    {
      id: "bridge", emoji: "🌉", name: "通勤拥堵大桥", tag: "钢桁架 · 中跨折断",
      line: "堵到怀疑人生的大桥，今天提前下班。",
      cam: { pos: [30, 18, 30], look: [0, 10, 0], orbitR: 34, orbitH: 10, orbitT: 9 },
      plan: [[-10.5, 5.25, -3, "rpg", 0], [0, 4, 0, "charge", 0.6]]
    },
    {
      id: "street", emoji: "🌆", name: "空袭 · 全街谢幕", tag: "八点连爆 · 大结局",
      line: "周末大结局：一整条街的烦恼，一次清空。",
      cam: { pos: [38, 26, 38], look: [0, 12, 0], orbitR: 46, orbitH: 16, orbitT: 11 },
      plan: [[-12.875, 28.5, -11.8, "rpg", 0], [4.49, 18, -10.51, "rpg", 0.5], [-11.6, 21.45, 3.4, "rpg", 1.0],
             [8.2, 12.3, 9.5, "charge", 1.5], [-4.5, 8.2, 12.0, "charge", 2.0], [12.0, 6.0, -3.0, "charge", 2.5],
             [-9.0, 4.5, -6.5, "charge", 3.0], [0.5, 15.0, 0.5, "rpg", 3.6]]
    }
  ];

  /* ---------- 2) 评语库（阈值对齐剧本标定分布：钟楼/烟囱可 S，rc 67% A，桥/停车楼 B） ---------- */
  function verdict(pct, topples) {
    if (pct >= 80) return { grade: "S", text: "彻·彻·底·底。这栋楼连同你的怨气，一起清零了。" };
    if (pct >= 55) return { grade: "A", text: "大快人心！结构工程师看了会沉默，你的周一已经不难过了。" };
    if (pct >= 25) return { grade: "B", text: "有点意思，但怨气还没放完——再来一发？" };
    if (pct >= 8) return { grade: "C", text: "就这？闹钟的 snooze 都比这响。换个大点的当量吧。" };
    return { grade: "D", text: "挠痒痒级别。建议直面本心：你到底在憋什么？" };
  }

  /* ---------- 3) DOM 容器与样式 ---------- */
  const css = document.createElement("style");
  css.textContent = `
#zen{position:fixed;inset:0;z-index:9;pointer-events:none;display:none}
#zen.on{display:block}
#zen .zpanel{position:fixed;background:linear-gradient(120deg,#0d1a20f5,#14252deb);backdrop-filter:blur(16px);border:1px solid #82928e55;box-shadow:0 25px 80px #0005}
/* zen 模式隐藏实验模式专属 UI（导航/武器/提示/帮助） */
body.zen-on #navigator,body.zen-on #weapons,body.zen-on #hint,body.zen-on #help,body.zen-on #analysis{display:none!important}
body.zen-on #telemetry{opacity:.75}
#zenPick{position:fixed;inset:0;overflow-y:auto;pointer-events:auto;display:flex;align-items:center;justify-content:center;padding:24px}
#zenPick .inner{width:min(760px,94vw)}
#zenPick h1{font-size:40px;letter-spacing:-.04em;margin:4px 0 6px}
#zenPick h2{font-size:17px;font-weight:500;color:#b9c6c5;margin:0 0 20px}
#zenCards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
@media(max-width:700px){#zenCards{grid-template-columns:1fr}}
.zcard{pointer-events:auto;text-align:left;background:#172627e8;border:1px solid #75817e;border-radius:3px;padding:14px 14px 12px;cursor:pointer;color:#f0eee9;min-height:44px;transition:border-color .15s,background .15s}
.zcard:hover{background:#345051;border-color:#ecb16c}
.zcard .em{font-size:26px;line-height:1.2}
.zcard .nm{font-size:16px;font-weight:700;margin:6px 0 2px}
.zcard .tg{font-size:12px;color:#e8b978}
.zcard .ln{font-size:12px;color:#b9c6c5;line-height:1.6;margin-top:6px}
.zcard.hot{grid-column:span 1;border-color:#e8b97899;background:#2a2f22e8}
#zenBack{margin-top:14px;width:100%;background:transparent;color:#b9c6c5;border-style:dashed}
#zenHud{position:fixed;left:28px;right:28px;bottom:24px;display:none;justify-content:space-between;align-items:flex-end;pointer-events:none}
#zen.on.fase-arm #zenHud{display:flex}
#zenStage{font-size:14px;color:#e4ece7;text-shadow:0 2px 8px #000;line-height:1.7;background:#0d1a20b0;padding:10px 14px;border-radius:3px;border:1px solid #82928e44}
#zenBoomBtn{pointer-events:auto;min-width:190px;font-size:19px;font-weight:800;letter-spacing:.14em;background:#a03325;color:#ffe7d9;border:1px solid #ff8a5e;padding:14px 22px;border-radius:3px;cursor:pointer;box-shadow:0 6px 30px #a0332588;animation:zenPulse 1.6s ease-in-out infinite}
#zenBoomBtn:hover{background:#c2432e;animation:none}
#zenBoomBtn:disabled{opacity:.5;cursor:default;animation:none}
@keyframes zenPulse{0%,100%{box-shadow:0 6px 30px #a0332588}50%{box-shadow:0 6px 46px #ff5a2e99}}
#zenCount{position:fixed;top:20%;width:100%;text-align:center;pointer-events:none;font-size:88px;font-weight:800;letter-spacing:.1em;color:#ffca88;text-shadow:0 4px 30px #000;display:none}
#zenReport{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:min(470px,92vw);padding:26px;pointer-events:auto;display:none}
#zenReport .zr-grade{font-size:64px;font-weight:800;color:#e7ab64;line-height:1}
#zenReport .zr-verdict{font-size:15px;line-height:1.7;color:#dfe8e3;margin:10px 0 4px}
#zenStats{display:flex;gap:10px;margin:18px 0}
#zenStats .stat{flex:1;background:#243b4066;border:1px solid #667d8033;border-radius:3px;padding:10px 12px}
#zenStats b{font-family:monospace;font-size:22px;display:block}
#zenStats span{font-size:11px;color:#bcc7c3}
#zenShare{width:100%;margin-top:4px}
@media(prefers-reduced-motion:reduce){#zenBoomBtn{animation:none}}
`;
  document.head.appendChild(css);

  const zen = document.createElement("div");
  zen.id = "zen";
  zen.innerHTML = `
<div id="zenPick" class="zpanel"><div class="inner">
  <div class="eyebrow">DEMOLITION / THERAPY</div>
  <h1>今天，炸点什么好呢？</h1>
  <h2>选一栋"恰如其分"的建筑，按下引爆器，把今天的不顺当场清零。</h2>
  <div id="zenCards"></div>
  <button id="zenBack">返回实验场</button>
</div></div>
<div id="zenHud">
  <div id="zenStage"></div>
  <button id="zenBoomBtn">引 爆 💥</button>
</div>
<div id="zenCount">3</div>
<div id="zenReport" class="zpanel">
  <div class="eyebrow" id="zrEyebrow">THERAPY / SESSION 001</div>
  <div class="zr-grade" id="zrGrade">S</div>
  <div class="zr-verdict" id="zrVerdict"></div>
  <div id="zenStats"></div>
  <div class="row">
    <button id="zenAgain" class="accent" style="flex:1">再炸一次</button>
    <button id="zenSwitch" style="flex:1">换个楼</button>
  </div>
  <button id="zenShare" style="margin-top:10px">下载解压成绩单 📋</button>
</div>`;
  document.body.appendChild(zen);
  const $ = id => document.getElementById(id);

  /* ---------- 4) 状态机 ---------- */
  const ZEN = window.BREACH_ZEN = { state: "off", scene: null, session: 0, last: null };
  let phase = "off";            // off | pick | arm | count | boom | settle | report
  let boomSeq = null;           // 剧本引爆序列
  let orbitT = 0;               // 环绕相位
  let boomClock = 0;            // 引爆后模拟秒（sim 基准）
  let blastsDone = 0, planBlasts = 0;
  const cam = { x: 0, y: 0, z: 0, lx: 0, ly: 0, lz: 0 };

  function show(id) { for (const k of ["zenPick", "zenReport"]) $(k).style.display = (k === id) ? "flex" : "none"; if (id === "zenReport") $("zenReport").style.display = "block"; }
  function setPhase(p) {
    phase = p; ZEN.state = p;
    zen.classList.toggle("on", p !== "off");
    zen.classList.toggle("fase-arm", p === "arm");
    $("zenCount").style.display = "none";
    if (p === "pick") { show("zenPick"); $("zenReport").style.display = "none"; }
    if (p === "arm") { show(""); $("zenReport").style.display = "none"; $("zenBoomBtn").disabled = false; $("zenBoomBtn").textContent = "引 爆 💥"; }
    if (p === "report") { show("zenReport"); }
  }

  /* ---------- 5) pick ---------- */
  (function buildCards() {
    const box = $("zenCards");
    for (const s of SCENES) {
      const c = document.createElement("button");
      c.className = "zcard" + (s.id === "street" ? " hot" : "");
      c.innerHTML = `<div class="em">${s.emoji}</div><div class="nm">${s.name}</div><div class="tg">${s.tag}</div><div class="ln">${s.line}</div>`;
      c.onclick = () => enterArm(s);
      box.appendChild(c);
    }
  })();

  function enterArm(s) {
    ZEN.scene = s; ZEN.session++;
    B.reset();
    B.setPreset(s.id);
    B.step(30);
    // 性能预案：进场即启用废墟治理（gone 档，爆后 6s 堆内被压件自动收敛，
    // 实测对象数 −35%+、active 快速下降；消失档解封逻辑由游戏自带，爆炸可还原）
    try { B.setPerfLab("plBury", "gone"); } catch (e) { /* 面板缺席时忽略 */ }
    // 观察机位 + 恢复运行
    const c = s.cam;
    B.camera(c.pos[0], c.pos[1], c.pos[2], c.look[0], c.look[1], c.look[2]);
    Ie = false;
    planBlasts = s.plan.length; blastsDone = 0;
    $("zenStage").innerHTML = `${s.emoji} <b>${s.name}</b> · ${s.tag}<br>已就位 ${planBlasts} 处炸药 —— 可以先四处走走，看清楚再炸。`;
    setPhase("arm");
  }

  /* ---------- 6) 倒计时 → 引爆 ---------- */
  let countLeft = 0;
  let simStart = 0;         // 引爆时刻的模拟秒基准（stats().sim，一切逻辑以模拟时钟为准）
  let slowRecoverAt = 0;    // 慢放恢复的模拟秒（sim 基准），0 = 无慢放
  function startCount() {
    $("zenBoomBtn").disabled = true;
    countLeft = 3; setPhase("count");
    $("zenCount").style.display = "block"; $("zenCount").textContent = "3";
  }
  function fire() {
    const s = ZEN.scene;
    boomSeq = s.plan.map(p => ({ t: p[4], x: p[0], y: p[1], z: p[2], kind: p[3], fired: false }));
    simStart = B.stats().sim;
    boomClock = 0; orbitT = 0;
    Ie = false; // 引爆期间模拟必须运行（倒计时后保险恢复）
    setPhase("boom");
    // 慢放：借设置面板 speed（内部 change 监听生效），1.6 模拟秒后恢复
    const sp = it("speed");
    if (sp) { sp.value = "0.35"; sp.dispatchEvent(new Event("change")); }
    slowRecoverAt = simStart + 1.6;
  }

  /* ---------- 7) 结算 ---------- */
  function settle() {
    const sp = it("speed");
    if (sp && sp.value !== "1") { sp.value = "1"; sp.dispatchEvent(new Event("change")); }
    // 废墟治理：gone 档（对象数收敛），下一次引爆或重建时自动生效
    try { B.setPerfLab("plBury", "gone"); } catch (e) { /* 面板缺席时忽略 */ }
    const m = B.metrics();
    const st = B.stats();
    const tp = B.topple();
    const b0 = (m.byBuilding && m.byBuilding[0]) || { damaged: 0, total: 1, released: 0, supportedHeight: 0 };
    const pct = Math.round(100 * b0.damaged / Math.max(1, b0.total));
    const v = verdict(pct, tp.runs ? tp.runs.length : 0);
    const failed = (st.structural && st.structural.failed) || 0;
    ZEN.last = { pct, grade: v.grade, verdict: v.text, damaged: b0.damaged, total: b0.total,
      released: b0.released || 0, spread: Math.min(999, Math.round(m.spread || 0)), failed, topples: tp.runs ? tp.runs.length : 0,
      scene: ZEN.scene.name, emoji: ZEN.scene.emoji, session: ZEN.session };
    $("zrEyebrow").textContent = `THERAPY / SESSION ${String(ZEN.session).padStart(3, "0")}`;
    $("zrGrade").textContent = v.grade;
    $("zrVerdict").textContent = v.text;
    $("zenStats").innerHTML =
      `<div class="stat"><b>${pct}%</b><span>破坏率</span></div>` +
      `<div class="stat"><b>${failed}</b><span>失效构件</span></div>` +
      `<div class="stat"><b>${ZEN.last.spread}m</b><span>波及半径</span></div>` +
      `<div class="stat"><b>${ZEN.last.released}</b><span>释放部件</span></div>`;
    Ie = true; // 结算冻结模拟，省算力（废墟定格在成绩单背后）
    setPhase("report");
  }

  /* ---------- 8) 成绩单 canvas ---------- */
  function shareCard() {
    const L = ZEN.last; if (!L) return;
    const cv = document.createElement("canvas");
    cv.width = 840; cv.height = 1000;
    const g = cv.getContext("2d");
    g.fillStyle = "#10191c"; g.fillRect(0, 0, 840, 1000);
    g.fillStyle = "#182830"; g.fillRect(40, 40, 760, 920);
    g.strokeStyle = "#82928e55"; g.lineWidth = 2; g.strokeRect(40, 40, 760, 920);
    g.textAlign = "left";
    g.fillStyle = "#e8b978"; g.font = "700 20px Inter, 'Microsoft YaHei', sans-serif";
    g.fillText("DEMOLITION / THERAPY", 80, 120);
    g.fillStyle = "#f0eee9"; g.font = "800 54px Inter, 'Microsoft YaHei', sans-serif";
    g.fillText("解压成绩单", 80, 190);
    g.fillStyle = "#b9c6c5"; g.font = "400 22px Inter, 'Microsoft YaHei', sans-serif";
    g.fillText(`${L.emoji} ${L.scene} · 第 ${String(L.session).padStart(3, "0")} 次`, 80, 240);
    g.fillStyle = "#e7ab64"; g.font = "800 120px Inter, 'Microsoft YaHei', sans-serif";
    g.fillText(L.grade, 80, 400);
    g.fillStyle = "#dfe8e3"; g.font = "400 24px Inter, 'Microsoft YaHei', sans-serif";
    const words = L.verdict.split(""); let ln = "", yy = 460;
    for (const w of words) {
      if (g.measureText(ln + w).width > 660) { g.fillText(ln, 80, yy); yy += 38; ln = w; } else ln += w;
    }
    g.fillText(ln, 80, yy);
    const rows = [["破坏率", L.pct + "%"], ["失效构件", L.failed], ["波及半径", L.spread + " m"], ["释放部件", L.released]];
    let y = 580;
    for (const [k, v2] of rows) {
      g.fillStyle = "#667d8088"; g.fillRect(80, y + 44, 680, 1);
      g.fillStyle = "#bcc7c3"; g.font = "400 20px Inter, 'Microsoft YaHei', sans-serif";
      g.fillText(k, 80, y + 30);
      g.fillStyle = "#f0eee9"; g.font = "700 30px Consolas, monospace"; g.textAlign = "right";
      g.fillText(String(v2), 760, y + 32); g.textAlign = "left";
      y += 60;
    }
    g.fillStyle = "#82928e"; g.font = "400 17px Inter, 'Microsoft YaHei', sans-serif";
    g.fillText(new Date().toLocaleDateString("zh-CN") + " · BREACH 0.9 爆破解压实验室 · 浏览器直接玩", 80, 900);
    g.fillStyle = "#82928e"; g.font = "500 15px Consolas, monospace";
    g.fillText("jadeejacson.github.io/neon-drift-gp", 80, 930);
    const a = document.createElement("a");
    a.download = `BREACH解压成绩单_S${String(L.session).padStart(3, "0")}_${L.grade}.png`;
    a.href = cv.toDataURL("image/png");
    a.click();
  }

  /* ---------- 9) 入口与退出 ---------- */
  function enterZen() {
    ZEN.session = ZEN.session || 0;
    zen.classList.add("on");
    document.body.classList.add("zen-on");
    setPhase("pick");
    Ie = true; // 菜单期间暂停
  }
  function exitZen() {
    setPhase("off");
    document.body.classList.remove("zen-on");
    Ie = true;
    it("menu").classList.remove("hidden");
    it("cross").classList.add("hidden");
  }
  function uiEntry() {
    const menuEl = it("menu");
    if (!menuEl || document.getElementById("zenEntry")) return;
    const b = document.createElement("button");
    b.id = "zenEntry"; b.className = "accent";
    b.style.marginTop = "10px"; b.style.width = "100%";
    b.textContent = "解压模式 · 炸掉今天的烦心事 💥";
    b.onclick = () => { menuEl.classList.add("hidden"); enterZen(); };
    menuEl.insertBefore(b, menuEl.querySelector(".row") || menuEl.children[menuEl.children.length - 2]);
    const sub = document.querySelector("#top .sub");
    if (sub) sub.innerHTML = '结构对照实验场 / 0.9.0 · <span id="sceneName"></span>';
  }
  $("zenBack").onclick = exitZen;
  $("zenBoomBtn").onclick = startCount;
  $("zenAgain").onclick = () => enterArm(ZEN.scene);
  $("zenSwitch").onclick = () => setPhase("pick");
  $("zenShare").onclick = shareCard;

  /* ---------- 10) 每帧驱动：视觉走 rAF（相机覆盖），逻辑走模拟时钟 ---------- */
  // tickBoom() 幂等（fired 标志防重复引爆），rAF 与 200ms 兜底 setInterval 都调它。
  // 关键自适应：rAF 被节流/缺席（headless、后台页签）时 stats().sim 不涨——
  // 此时 zen 主动 B.step() 驱动模拟（速度档换算帧数）；真实浏览器里游戏主循环
  // 自跑，zen 检测到 sim 在涨就只做观察者，不干预、不双倍速。
  let lastSim = -1;
  function tickBoom() {
    if (phase !== "boom") return;
    let sim = B.stats().sim;
    const sp = it("speed");
    const speed = sp ? parseFloat(sp.value) || 1 : 1;
    if (sim === lastSim && !Ie) {
      // 游戏主循环没在推进 → zen 补帧（200ms 间隔 × 30fps 等效 = 6 帧 × 速度档）
      B.step(Math.max(1, Math.round(6 * speed)));
      sim = B.stats().sim;
    }
    lastSim = sim;
    boomClock = sim - simStart;
    // 引爆序列
    for (const p of boomSeq) {
      if (!p.fired && boomClock >= p.t) { p.fired = true; blastsDone++; B.explode(p.x, p.y, p.z, p.kind); }
    }
    // 慢放恢复（1.6 模拟秒后回 1×）
    if (slowRecoverAt && boomClock >= 1.6) {
      slowRecoverAt = 0;
      if (sp) { sp.value = "1"; sp.dispatchEvent(new Event("change")); }
    }
    // 结束判定：全部引爆 + 世界稳定或超时（模拟秒）
    const allFired = blastsDone >= boomSeq.length;
    const st = B.stats();
    const quiet = allFired && (st.active < 6 || boomClock > ZEN.scene.cam.orbitT + 6);
    if (quiet) settle();
  }

  function frame() {
    requestAnimationFrame(frame);
    if (phase === "off" || phase === "pick") return;
    tickBoom();
    if (phase === "boom") {
      // 环绕相机（每帧覆盖式写 bt，零分配；rAF 被节流时相机只是少更新，不影响结算）
      const c = ZEN.scene.cam;
      orbitT += 1 / 120;
      cam.x = c.look[0] + c.orbitR * Math.cos(orbitT);
      cam.z = c.look[2] + c.orbitR * Math.sin(orbitT);
      cam.y = c.orbitH + 4 * Math.sin(orbitT * 0.5);
      bt.position.set(cam.x, cam.y, cam.z);
      bt.lookAt(c.look[0], c.look[1], c.look[2]);
    }
  }
  requestAnimationFrame(frame);

  /* ---------- 11) 倒计时与兜底推进（setInterval，不依赖 rAF） ---------- */
  setInterval(() => {
    if (phase !== "count") { tickBoom(); return; }
    countLeft -= 1;
    if (countLeft <= 0) { $("zenCount").textContent = "💥"; setTimeout(fire, 220); }
    else $("zenCount").textContent = String(countLeft);
  }, 1000);
  setInterval(tickBoom, 200);

  /* ---------- 12) 键盘：zen 模式下 R 重放 / Esc 退出 ---------- */
  document.addEventListener("keydown", e => {
    if (phase === "off" || phase === "pick") return;
    if (e.code === "KeyR") { e.preventDefault(); enterArm(ZEN.scene); }
    if (e.code === "Escape") { e.preventDefault(); exitZen(); }
  });

  /* ---------- 13) 启动 ---------- */
  if (document.readyState === "complete" || document.readyState === "interactive") uiEntry();
  else document.addEventListener("DOMContentLoaded", uiEntry);
})();
