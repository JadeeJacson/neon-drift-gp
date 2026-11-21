// BREACH 0.8.2 探针 2 —— 视觉/速度/布点/倒塌触发
// 用法: NODE_PATH=".../zhuxing/node_modules" node qa/probe2-visual.cjs
// 产出: _scratch/breach-zen/ 下 4 张截图 + probe2-result.json
const { chromium } = require("playwright");
const { pathToFileURL } = require("url");
const fs = require("fs");
const path = require("path");

const DIR = "F:/Dev/Projects/game-lab/neon-drift-gp-web/games/breach";
const URL_QA = pathToFileURL(path.join(DIR, "BREACH-0.8.2.html")).href + "?qa";
const OUTDIR = "F:/Dev/Projects/game-lab/_scratch/breach-zen";

const log = (...a) => console.log("[probe2]", ...a);

(async () => {
  fs.mkdirSync(OUTDIR, { recursive: true });
  const browser = await chromium.launch({
    executablePath: "C:\\Users\\Lenovo\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const perr = [];
  page.on("pageerror", e => perr.push(String(e).slice(0, 200)));
  await page.goto(URL_QA, { timeout: 30000 });
  await page.waitForFunction("!!window.BREACH", null, { timeout: 30000, polling: 200 });
  await page.waitForTimeout(1500);
  const report = { pageerrors: perr };

  // ---- 1) speed 设置项的可选值 ----
  report.speed = await page.evaluate(`(() => {
    const el = document.getElementById("speed");
    return el ? { tag: el.tagName, options: [...el.options || []].map(o => o.value + ":" + o.text), value: el.value } : null;
  })()`);
  log("speed:", JSON.stringify(report.speed));

  // ---- 2) perfLab 正确传参 + bury 开关 ----
  report.perfLab = await page.evaluate(`(() => {
    const B = window.BREACH, out = {};
    const el = document.getElementById("plBury");
    out.plBury = el ? { tag: el.tagName, options: [...el.options || []].map(o => o.value + ":" + o.text), value: el.value } : null;
    try { out.set = B.setPerfLab("plBury", "gone"); } catch (e) { out.err = String(e).slice(0, 160); }
    out.after = B.perfLab();
    return out;
  })()`);
  log("perfLab:", JSON.stringify(report.perfLab).slice(0, 400));

  // ---- 3) 四场景视觉采样：机位引爆前后截图 ----
  const scenes = [
    { name: "rc", cam: [26, 20, 26], look: [0, 8, 0] },
    { name: "clocktower", cam: [24, 26, 24], look: [0, 12, 0] },
    { name: "bridge", cam: [30, 18, 30], look: [0, 10, 0] },
    { name: "parking", cam: [28, 18, 28], look: [0, 9, 0] },
  ];
  report.scenes = [];
  for (const s of scenes) {
    const r = await page.evaluate(`(async ([name, cam, look]) => {
      const B = window.BREACH;
      B.reset(); B.setPreset(name); B.step(40);
      B.camera(cam[0], cam[1], cam[2], look[0], look[1], look[2]);
      B.step(2);
      // 相机是否被主循环覆盖：step 后重新读 render 画一帧（视觉验证交给截图）
      return { fps: B.render().fps };
    })(${JSON.stringify([s.name, s.cam, s.look])})`);
    await page.screenshot({ path: path.join(OUTDIR, `pre-${s.name}.png`) });

    // 引爆（三处 charge 分布在楼体）+ 环绕 8 秒截图
    await page.evaluate(`(([name, cam, look]) => {
      const B = window.BREACH;
      const R = 6;
      B.explode(Math.cos(0) * R * 0.3, 3, Math.sin(0) * R * 0.3, "charge");
      B.explode(Math.cos(2.1) * R * 0.3, 6, Math.sin(2.1) * R * 0.3, "charge");
      B.explode(Math.cos(4.2) * R * 0.3, 9, Math.sin(4.2) * R * 0.3, "charge");
      window.__orbit = (t) => {
        B.camera(look[0] + 34 * Math.cos(t), 14 + 6 * Math.sin(t * 0.7), look[2] + 34 * Math.sin(t), look[0], look[1], look[2]);
      };
    })(${JSON.stringify([s.name, s.cam, s.look])})`);
    for (let k = 0; k < 8; k++) {
      await page.evaluate(`(t => { window.BREACH.step(30); window.__orbit(t); })(${(k + 1) * 0.35})`);
      await page.waitForTimeout(60);
      if (k === 1 || k === 4 || k === 7) {
        await page.screenshot({ path: path.join(OUTDIR, `post-${s.name}-t${k}.png`) });
      }
    }
    const fin = await page.evaluate(`(() => { const B = window.BREACH;
      return { fps: B.render().fps, topple: { runs: B.topple().runs.length, total: B.topple().total },
        metrics: B.metrics(), segs: B.segStats(), finite: B.stats().finite }; })()`);
    report.scenes.push({ name: s.name, ...r, ...fin });
    log(s.name, "fps:", fin.fps, "toppleRuns:", fin.topple.runs, "damaged:", fin.metrics.byBuilding[0] && fin.metrics.byBuilding[0].damaged);
  }

  // ---- 4) addAimPoint（准星布点按钮）行为 ----
  report.addAim = await page.evaluate(`(() => {
    const btn = document.getElementById("addAimPoint");
    return btn ? { tag: btn.tagName, text: (btn.textContent || "").slice(0, 40) } : null;
  })()`);

  // ---- 5) demo() 是什么（不动画面地看返回）----
  report.demoType = await page.evaluate(`(() => { try { return typeof window.BREACH.demo; } catch (e) { return String(e).slice(0,100); } })()`);

  await browser.close();
  fs.writeFileSync(path.join(OUTDIR, "probe2-result.json"), JSON.stringify(report, null, 1), "utf-8");
  log("done. pageerrors:", perr.length);
})().catch(e => { console.error("[probe2] FATAL", e); process.exit(1); });
