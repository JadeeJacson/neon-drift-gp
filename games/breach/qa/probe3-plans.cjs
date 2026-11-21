// BREACH 0.8.2 探针 3 —— 官方示例方案（保证倒塌的配方）+ UI 流程
// 用法: NODE_PATH=".../zhuxing/node_modules" node qa/probe3-plans.cjs
const { chromium } = require("playwright");
const { pathToFileURL } = require("url");
const fs = require("fs");
const path = require("path");

const DIR = "F:/Dev/Projects/game-lab/neon-drift-gp-web/games/breach";
const URL_QA = pathToFileURL(path.join(DIR, "BREACH-0.8.2.html")).href + "?qa";
const OUT = "F:/Dev/Projects/game-lab/_scratch/breach-zen/probe3-result.json";
const log = (...a) => console.log("[probe3]", ...a);

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Users\\Lenovo\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const perr = [];
  page.on("pageerror", e => perr.push(String(e).slice(0, 200)));
  await page.goto(URL_QA, { timeout: 30000 });
  await page.waitForFunction("!!window.BREACH", null, { timeout: 30000, polling: 200 });
  await page.waitForTimeout(1200);
  const report = { pageerrors: perr };

  // ---- 1) 每场景官方示例方案 ----
  const scenes = ["rc", "steel", "street", "chimney", "bridge", "parking", "clocktower", "tower", "house"];
  report.plans = await page.evaluate(`(async (scenes) => {
    const B = window.BREACH, out = {};
    for (const s of scenes) {
      try {
        B.reset(); B.setPreset(s); B.step(10);
        const btn = document.getElementById("examplePlan");
        if (!btn) { out[s] = { err: "no button" }; continue; }
        btn.click();
        const lab = B.lab();
        out[s] = { title: lab.plan.title, points: structuredClone(lab.plan.points), wind: lab.plan.wind, duration: lab.plan.duration };
      } catch (e) { out[s] = { err: String(e).slice(0, 160) }; }
    }
    return out;
  })(${JSON.stringify(scenes)})`);
  for (const [s, p] of Object.entries(report.plans)) {
    log(s, p.err ? "ERR " + p.err : `points=${p.points.length} wind=${p.wind} dur=${p.duration} :: ${JSON.stringify(p.points).slice(0, 180)}`);
  }

  // ---- 2) 官方配方完整跑一轮 rc：runPlan 12 秒后的账 ----
  report.runRc = await page.evaluate(`(async () => {
    const B = window.BREACH;
    B.reset(); B.setPreset("rc"); B.step(10);
    document.getElementById("examplePlan").click();
    const plan = B.lab().plan;
    B.reset(); B.loadPlan(structuredClone(plan));
    B.runPlan();
    // runPlan 内部自己重建+计时；轮询到结束（最多 40s 模拟）
    for (let i = 0; i < 2400; i++) { B.step(1); if (!B.lab().running) break; }
    return { running: B.lab().running, results: B.lab().results, first: B.lab().first,
      metrics: B.metrics(), topple: { runs: B.topple().runs.length, total: B.topple().total },
      segs: B.segStats(), stats: { finite: B.stats().finite, failed: B.stats().structural && B.stats().structural.failed, fps: B.stats().fps } };
  })()`);
  log("rc runPlan:", JSON.stringify(report.runRc).slice(0, 600));

  // ---- 3) resume 流程：点「进入实验场」后 UI 状态 ----
  report.resumeFlow = await page.evaluate(`(() => {
    const B = window.BREACH;
    B.reset(); B.setPreset("rc");
    document.getElementById("resume").click();
    const vis = id => { const e = document.getElementById(id); return e ? !e.classList.contains("hidden") : null; };
    return { menu: vis("menu"), cross: vis("cross"), tools: vis("tools"), hint: vis("hint"),
      notice: (document.getElementById("notice").textContent || "").slice(0, 80),
      muted: document.getElementById("mute").textContent };
  })()`);
  log("resumeFlow:", JSON.stringify(report.resumeFlow));
  await page.waitForTimeout(2500);
  await page.screenshot({ path: "F:/Dev/Projects/game-lab/_scratch/breach-zen/ingame-first.png" });

  await browser.close();
  fs.writeFileSync(OUT, JSON.stringify(report, null, 1), "utf-8");
  log("done. pageerrors:", perr.length);
})().catch(e => { console.error("[probe3] FATAL", e); process.exit(1); });
