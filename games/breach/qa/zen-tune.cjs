// BREACH 0.9 剧本标定 —— 批量试炸点组合，按破坏率/倒塌/收敛选优
// 用法: NODE_PATH=".../zhuxing/node_modules" node qa/zen-tune.cjs
const { chromium } = require("playwright");
const { pathToFileURL } = require("url");
const fs = require("fs");
const path = require("path");

const DIR = "F:/Dev/Projects/game-lab/neon-drift-gp-web/games/breach";
const URL_QA = pathToFileURL(path.join(DIR, "BREACH-0.8.2.html")).href + "?qa";
const OUT = "F:/Dev/Projects/game-lab/_scratch/breach-zen/zen-tune-result.json";
const log = (...a) => console.log("[tune]", ...a);

// 候选剧本：key = 场景:方案名
const TRIALS = {
  "rc:t1-单侧三层剪+对角腰RPG": [[-5, 3, -5, "charge"], [-5, 6, -5, "charge"], [-5, 9, -5, "charge"], [5, 12, 5, "rpg"]],
  "rc:t2-单侧剪+顶RPG": [[-5.4, 3, -5.4, "charge"], [-5, 7, -5, "charge"], [-5.4, 11, -5.4, "charge"], [0, 16, 0, "rpg"]],
  "rc:t3-官方RPG+同侧底剪": [[-5.4, 17.1, -5.4, "rpg"], [-5.4, 3.2, -5.4, "charge"], [-5.4, 7, -5.4, "charge"]],
  "rc:t4-双侧底剪+腰RPG": [[-5, 3, -5, "charge"], [5, 3, 5, "charge"], [-5.4, 17.1, -5.4, "rpg"]],
  "rc:t5-单侧四连剪": [[-5, 2.5, -5, "charge"], [-5, 5, -5, "charge"], [-5, 7.5, -5, "charge"], [-5, 10, -5, "charge"]],

  "clocktower:t1-螺旋剪+RPG": [[0, 3, -1.2, "charge"], [1.2, 6, 0, "charge"], [0, 9, 1.2, "charge"], [0, 14.7, -1.24, "rpg"]],
  "clocktower:t2-官方RPG+底剪": [[0, 14.7, -1.24, "rpg"], [1, 3.5, 1, "charge"], [-1, 5, -1, "charge"]],
  "clocktower:t3-单侧双剪+RPG": [[1.4, 4, 0.5, "charge"], [1.4, 7, 0.5, "charge"], [0, 12, -1.2, "rpg"]],

  "parking:t1-底剪+官方RPG": [[-11.34, 2, -8.4, "charge"], [-6, 2, -4, "charge"], [-11.34, 7.75, -8.4, "rpg"]],
  "parking:t2-单排底剪+RPG": [[-11, 1.5, -8, "charge"], [-11, 1.5, -2, "charge"], [-11, 1.5, 4, "charge"], [-11.34, 7.75, -8.4, "rpg"]],
  "parking:t3-官方RPG单发": [[-11.34, 7.75, -8.4, "rpg"]],

  "chimney:t1-中段剪+RPG": [[0, 6, 0.6, "charge"], [0.4, 10, 0.6, "charge"], [0, 17.6, -0.64, "rpg"]],
  "chimney:t2-单侧双剪+RPG": [[0.8, 3, 0.3, "charge"], [0.8, 5, 0.3, "charge"], [0, 12, -0.6, "rpg"]],
  "chimney:t3-官方RPG单发": [[0, 17.6, -0.64, "rpg"]],

  "bridge:t1-桥墩三连剪": [[-10.5, 2, -3, "charge"], [0, 2, 0, "charge"], [10.5, 2, 3, "charge"]],
  "bridge:t2-官方RPG+中墩": [[-10.5, 5.25, -3, "rpg"], [0, 4, 0, "charge"]],
  "bridge:t3-官方RPG单发": [[-10.5, 5.25, -3, "rpg"]],
};

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Users\\Lenovo\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const perr = [];
  page.on("pageerror", e => perr.push(String(e).slice(0, 160)));
  await page.goto(URL_QA, { timeout: 30000 });
  await page.waitForFunction("!!window.BREACH", null, { timeout: 30000, polling: 200 });
  await page.waitForTimeout(1200);

  const results = await page.evaluate(`(async (trials) => {
    const B = window.BREACH, out = {};
    for (const [key, pts] of trials) {
      const scene = key.split(":")[0];
      B.reset(); B.setPreset(scene); B.step(20);
      const t0 = performance.now();
      // 按 at 序列引爆（简化：间隔 0.5s 模拟 = 30 步）
      let i = 0;
      for (const p of pts) {
        B.explode(p[0], p[1], p[2], p[3]);
        B.step(30); i++;
      }
      // 推 12 模拟秒（720 步），记录收敛时刻
      let settleStep = -1;
      for (let s2 = 0; s2 < 720; s2++) {
        B.step(1);
        if (settleStep < 0 && B.stats().active < 8) { settleStep = s2; }
      }
      const m = B.metrics(), st = B.stats(), tp = B.topple();
      const b0 = (m.byBuilding && m.byBuilding[0]) || { damaged: 0, total: 1, released: 0 };
      out[key] = {
        pct: Math.round(100 * b0.damaged / Math.max(1, b0.total)),
        damaged: b0.damaged, total: b0.total, released: b0.released || 0,
        topples: tp.runs ? tp.runs.length : 0,
        failed: (st.structural && st.structural.failed) || 0,
        spread: Math.round(m.spread || 0),
        settleSec: settleStep >= 0 ? +(settleStep / 60).toFixed(1) : null,
        finite: st.finite, wallMs: Math.round(performance.now() - t0)
      };
    }
    return out;
  })(${JSON.stringify(Object.entries(TRIALS))})`);

  await browser.close();
  fs.writeFileSync(OUT, JSON.stringify({ results, pageerrors: perr }, null, 1), "utf-8");
  const rows = Object.entries(results).sort((a, b) => (b[1].topples * 100 + b[1].pct) - (a[1].topples * 100 + a[1].pct));
  log("排名（topples 优先，pct 次之）：");
  for (const [k, v] of rows) log(`${k.padEnd(34)} pct=${String(v.pct).padStart(3)}% topples=${v.topples} failed=${String(v.failed).padStart(4)} released=${String(v.released).padStart(4)} settle=${v.settleSec}s finite=${v.finite}`);
  log("pageerrors:", perr.length);
})().catch(e => { console.error("[tune] FATAL", e); process.exit(1); });
