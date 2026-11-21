// BREACH 0.8.2 API 探针 —— 解压模式（zen mode）施工前摸底
// 用法: NODE_PATH="F:/Dev/Projects/game-lab/neon-drift-gp-web/games/zhuxing/node_modules" node qa/probe-api.cjs
// 产出: _scratch/breach-zen/probe-api-result.json
const { chromium } = require("playwright");
const { pathToFileURL } = require("url");
const fs = require("fs");
const path = require("path");

const DIR = "F:/Dev/Projects/game-lab/neon-drift-gp-web/games/breach";
const URL_QA = pathToFileURL(path.join(DIR, "BREACH-0.8.2.html")).href + "?qa";
const URL_PLAIN = pathToFileURL(path.join(DIR, "BREACH-0.8.2.html")).href;
const OUT = "F:/Dev/Projects/game-lab/_scratch/breach-zen/probe-api-result.json";

const log = (...a) => console.log("[probe]", ...a);

(async () => {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const browser = await chromium.launch({
    executablePath: "C:\\Users\\Lenovo\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe",
  });
  const report = { errors: [], pageerrors: [] };

  // ---- 0) 无 ?qa 时 BREACH 桥是否注册 ----
  {
    const p = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    p.on("pageerror", e => report.pageerrors.push(String(e).slice(0, 300)));
    await p.goto(URL_PLAIN, { timeout: 30000 });
    await p.waitForTimeout(2500);
    report.bridgeWithoutQa = await p.evaluate("typeof window.BREACH");
    await p.close();
  }

  // ---- 主页面 ----
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on("pageerror", e => report.pageerrors.push(String(e).slice(0, 300)));
  page.on("console", m => { if (m.type() === "error") report.errors.push(m.text().slice(0, 300)); });
  await page.goto(URL_QA, { timeout: 30000 });
  await page.waitForFunction("!!window.BREACH", null, { timeout: 30000, polling: 200 });
  await page.waitForTimeout(1200);
  log("bridge up");

  const evl = src => page.evaluate(src);

  // ---- 1) 基础状态 ----
  report.initial = await evl(`(() => {
    const B = window.BREACH;
    return {
      stats: B.stats(), render: B.render(), perf: B.perfBreak(), perfLab: B.perfLab(),
      bury: B.bury(), parked: B.parked(), autoTier: B.autoTier(), lab: B.lab().plan
    };
  })()`);

  // ---- 2) 场景名合法性（每个 reset→setPreset→step→finite）----
  const names = ["rc", "steel", "street", "chimney", "bridge", "parking", "clocktower", "tower", "house"];
  report.presets = await evl(`(async (names) => {
    const B = window.BREACH, out = [];
    for (const n of names) {
      try {
        B.reset();
        B.setPreset(n);
        B.step(30);
        const s = B.stats(), r = B.render();
        out.push({ name: n, ok: true, finite: s.finite, fps: r.fps, drawCalls: r.drawCalls });
      } catch (e) { out.push({ name: n, ok: false, err: String(e).slice(0, 160) }); }
    }
    return out;
  })(${JSON.stringify(names)})`);
  for (const p of report.presets) log("preset", p.name, p.ok ? `finite=${p.finite} fps=${p.fps} dc=${p.drawCalls}` : "FAIL " + p.err);

  // ---- 3) camera 持续性：设置后 step 120，再看 render 是否仍活着（视觉覆盖问题另测）----
  report.camera = await evl(`(() => {
    const B = window.BREACH;
    B.camera(20, 18, 20, 0, 8, 0);
    B.step(120);
    const r1 = B.render();
    return { drawCalls: r1.drawCalls, fps: r1.fps };
  })()`);

  // ---- 4) rc 场景布点方案 API：lab/addPoint/loadPlan/runPlan ----
  report.labProbe = await evl(`(() => {
    const B = window.BREACH, out = {};
    try { out.lab = B.lab(); } catch (e) { out.labErr = String(e).slice(0, 200); }
    try { B.addPoint(0, 4, 0); out.addPointXYZ = "ok"; } catch (e) { out.addPointXYZ = String(e).slice(0, 200); }
    try { out.labAfter = { plan: B.lab().plan, running: B.lab().running }; } catch (e) { out.labAfterErr = String(e).slice(0, 200); }
    return out;
  })()`);
  log("lab:", JSON.stringify(report.labProbe).slice(0, 500));

  // ---- 5) 引爆 + 数据形状（rc，三处 charge）----
  report.blast = await evl(`(() => {
    const B = window.BREACH;
    B.reset(); B.setPreset("rc"); B.step(20);
    const t0 = performance.now();
    B.explode(-1.5, 3, 0, "charge");
    B.explode(1.5, 5, 0, "charge");
    B.explode(0, 7, 0, "charge");
    const boomMs = performance.now() - t0;
    B.step(600); // 10s
    return {
      boomMs,
      stats: B.stats(), collapse: B.collapse(), topple: B.topple(), sections: B.sections(),
      segs: B.segStats(), bury: B.bury(), parked: B.parked(),
      perf: B.perfBreak(), render: B.render(), metrics: B.metrics ? B.metrics() : null
    };
  })()`);
  log("blast done. finite:", report.blast.stats && report.blast.stats.finite,
      "fps:", report.blast.render && report.blast.render.fps,
      "bury:", JSON.stringify(report.blast.bury));

  // ---- 6) 空袭 ----
  report.raid = await evl(`(() => {
    const B = window.BREACH;
    B.reset(); B.setPreset("street"); B.step(20);
    try { B.raidStart(); } catch (e) { return { err: String(e).slice(0, 200) }; }
    B.step(240);
    return { raid: B.raid(), render: B.render() };
  })()`);
  log("raid:", JSON.stringify(report.raid).slice(0, 300));

  // ---- 7) perfLab 开关 API 验证 ----
  report.perfLabSet = await evl(`(() => {
    const B = window.BREACH, out = {};
    try { out.buryGone = B.setPerfLab("bury", "gone"); } catch (e) { out.buryErr = String(e).slice(0, 200); }
    try { out.after = B.perfLab(); } catch (e) { out.afterErr = String(e).slice(0, 200); }
    return out;
  })()`);

  // ---- 8) 全局可发现性：document 里有哪些 UI 容器 id（解压模式 DOM 叠层的挂点）----
  report.dom = await evl(`(() => {
    const ids = [...document.querySelectorAll("[id]")].map(e => e.id).slice(0, 80);
    const tags = document.body.children.length;
    return { ids, bodyChildren: tags };
  })()`);

  await page.close();
  await browser.close();

  fs.writeFileSync(OUT, JSON.stringify(report, null, 1), "utf-8");
  log("written", OUT, "pageerrors:", report.pageerrors.length, "consoleErrors:", report.errors.length);
})().catch(e => { console.error("[probe] FATAL", e); process.exit(1); });
