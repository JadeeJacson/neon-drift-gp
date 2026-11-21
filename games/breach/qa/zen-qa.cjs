// BREACH 0.9.0 ZEN 解压模式 QA 回归
// 用法: NODE_PATH=".../zhuxing/node_modules" node qa/zen-qa.cjs
// 断言：无 ?qa 桥自建、入口按钮、pick→arm→count→boom→report 全流程、
//       结算数据有效、canvas 成绩单可绘制、性能采样、无真实 pageerror
const { chromium } = require("playwright");
const { pathToFileURL } = require("url");
const fs = require("fs");
const path = require("path");

const DIR = "F:/Dev/Projects/game-lab/neon-drift-gp-web/games/breach";
const URL_PLAIN = pathToFileURL(path.join(DIR, "BREACH-0.9.0.html")).href;
const OUT = "F:/Dev/Projects/game-lab/_scratch/breach-zen/zen-qa-result.json";
const log = (...a) => console.log("[zenqa]", ...a);

const KNOWN_NOISE = /faceNormals|points into the shape/;

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Users\\Lenovo\\AppData\\Local\\ms-playwright\\chromium-1243\\chrome-win64\\chrome.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on("pageerror", e => { const s = String(e); if (!KNOWN_NOISE.test(s)) errors.push("pageerror: " + s.slice(0, 300)); });
  page.on("console", m => { if (m.type() === "error" && !KNOWN_NOISE.test(m.text())) errors.push("console: " + m.text().slice(0, 300)); });
  await page.goto(URL_PLAIN, { timeout: 30000 });
  await page.waitForTimeout(2000);

  const A = [];
  const assert = (name, cond) => { A.push([name, !!cond]); log(cond ? "PASS" : "FAIL", name); };
  const vis = id => page.evaluate(`(() => { const e = document.getElementById(${JSON.stringify(id)}); return e ? !e.classList.contains("hidden") && getComputedStyle(e).display !== "none" : false; })()`);

  // 1) 桥自建（无 ?qa）
  const bridge = await page.evaluate("typeof window.BREACH");
  assert("window.BREACH 自建（无 ?qa）", bridge === "object");
  assert("window.BREACH_ZEN 存在", await page.evaluate("typeof window.BREACH_ZEN === 'object'"));

  // 2) 主菜单入口按钮
  assert("主菜单存在", await vis("menu"));
  assert("zen 入口按钮存在", await page.evaluate("!!document.getElementById('zenEntry')"));
  await page.click("#zenEntry");
  await page.waitForTimeout(400);
  assert("pick 面板显示", await page.evaluate("getComputedStyle(document.getElementById('zenPick')).display !== 'none'"));
  assert("6 张楼卡", (await page.$$("#zenCards .zcard")).length === 6);

  // 3) 选教学楼 → arm
  await page.evaluate("document.querySelectorAll('#zenCards .zcard')[0].click()");
  await page.waitForTimeout(600);
  assert("arm 阶段（HUD 显示）", await page.evaluate("document.getElementById('zen').classList.contains('fase-arm')"));
  const stage = await page.evaluate("document.getElementById('zenStage').textContent");
  assert("arm 文案含'已就位'", stage.includes("已就位"));
  assert("引爆按钮可用", await page.evaluate("!document.getElementById('zenBoomBtn').disabled"));

  // 4) 引爆 → 倒计时 → boom
  await page.click("#zenBoomBtn");
  await page.waitForTimeout(500);
  assert("倒计时显示", await page.evaluate("getComputedStyle(document.getElementById('zenCount')).display !== 'none'"));
  await page.waitForTimeout(3600); // 3s 倒计时 + fire
  const state1 = await page.evaluate("window.BREACH_ZEN.state");
  assert("进入 boom", state1 === "boom");

  // 5) 等结算（最长 40s wall）
  let ok = false, report = null;
  for (let i = 0; i < 80; i++) {
    await page.waitForTimeout(500);
    if (await page.evaluate("window.BREACH_ZEN.state") === "report") { ok = true; break; }
  }
  assert("结算 report 出现", ok);
  if (ok) {
    report = await page.evaluate("window.BREACH_ZEN.last");
    assert("结算数据齐全", report && report.total > 0 && report.pct >= 0 && !!report.grade);
    log("结算:", JSON.stringify(report));
    assert("成绩单数字可见", await page.evaluate("document.getElementById('zrGrade').textContent.length > 0"));
    // canvas 成绩单可绘制（不真下载，改写 a.click 拦截）
    const dataUrlLen = await page.evaluate(`(() => {
      let len = 0;
      const orig = HTMLAnchorElement.prototype.click;
      HTMLAnchorElement.prototype.click = function(){ if(this.href.startsWith("data:image/png")) len = this.href.length; };
      try { document.getElementById("zenShare").click(); } catch(e){}
      HTMLAnchorElement.prototype.click = orig;
      return len;
    })()`);
    assert("成绩单 PNG 可生成 (>40KB)", dataUrlLen > 40000);
  }

  // 6) 再炸一次闭环
  await page.click("#zenAgain");
  await page.waitForTimeout(800);
  assert("再炸一次回 arm", await page.evaluate("window.BREACH_ZEN.state") === "arm");

  // 7) Esc 退出回实验场
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  assert("Esc 退出 zen", await page.evaluate("window.BREACH_ZEN.state") === "off");
  assert("退出后主菜单回归", await vis("menu"));

  // 8) 性能采样：跑 5s 记录 fps
  const fps = await page.evaluate(`(async () => {
    document.getElementById("zenEntry").click();
    await new Promise(r => setTimeout(r, 300));
    document.querySelectorAll('#zenCards .zcard')[0].click();
    await new Promise(r => setTimeout(r, 600));
    document.getElementById("zenBoomBtn").click();
    await new Promise(r => setTimeout(r, 4000));
    const s = [];
    for (let i = 0; i < 5; i++) { await new Promise(r => setTimeout(r, 1000)); s.push(window.BREACH.render().fps); }
    return { fps: s, live: window.BREACH.stats().active, finite: window.BREACH.stats().finite };
  })()`);
  log("fps 采样:", JSON.stringify(fps));
  assert("全程 finite", fps.finite === true);
  // headless 为纯 CPU SwiftShader 软渲染，最坏口径 ≥15fps；真实浏览器 GPU 另行实机验收
  assert("fps >= 15 (headless 口径)", Math.min(...fps.fps) >= 15);

  // 截图存档
  await page.screenshot({ path: "F:/Dev/Projects/game-lab/_scratch/breach-zen/zen-final.png" });

  await browser.close();
  const pass = A.filter(x => x[1]).length;
  fs.writeFileSync(OUT, JSON.stringify({ pass, total: A.length, A, errors, fps }, null, 1), "utf-8");
  log(`完成 ${pass}/${A.length} · 非噪音错误 ${errors.length}`);
  if (errors.length) errors.slice(0, 5).forEach(e => console.log("  ERR:", e));
  process.exit(errors.length || pass < A.length ? 1 : 0);
})().catch(e => { console.error("[zenqa] FATAL", e); process.exit(1); });
