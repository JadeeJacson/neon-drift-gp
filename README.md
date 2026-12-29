# Neon Drift GP · 网页游戏集

Game Lab 的 10 款网页作品，包含霓虹漂移、海岛投递、太空探索、生存射击和卡牌策略。[打开游戏大厅](https://jadeejacson.github.io/neon-drift-gp/)

**《海风邮局》**有三条固定航线和一条每日航线。收邮票、给岛屿和渔船投信，返航后保存成绩明信片。每日航线按 UTC 换线，有独立的当天纪录。[在线游玩](https://jadeejacson.github.io/neon-drift-gp/games/seabreeze/) · [操作与离线打包](games/seabreeze/README.md)

## 作品目录

| 游戏 | 内容 | 工程目录 |
| --- | --- | --- |
| [Neon Drift GP](https://jadeejacson.github.io/neon-drift-gp/games/neon-drift-gp/) | 街机漂移、杯赛、改装车库 | [`neon-drift-gp`](games/neon-drift-gp) |
| [海风邮局](https://jadeejacson.github.io/neon-drift-gp/games/seabreeze/) | 水上飞机、海岛投递、明信片 | [`seabreeze`](games/seabreeze) |
| [黑冰协议](https://jadeejacson.github.io/neon-drift-gp/games/black-ice-protocol/) | 三关生存射击、武器强化与首领 | [`black-ice-protocol`](games/black-ice-protocol) |
| [零日](https://jadeejacson.github.io/neon-drift-gp/games/zero-day/) | 卡牌组合、分支路线与义体取舍 | [`zero-day`](games/zero-day) |
| [Tokyo Cityscape](https://jadeejacson.github.io/neon-drift-gp/games/tokyo-city/) | 东京街头驾驶与昼夜漫游 | [`tokyo-city`](games/tokyo-city) |
| [Solar Flight](https://jadeejacson.github.io/neon-drift-gp/games/solar-flight/) | 太阳系航行与导航任务 | [`solar-flight`](games/solar-flight) |
| [逐星 · 量子纪元](https://jadeejacson.github.io/neon-drift-gp/games/zhuxing/) | 微缩宇宙探索、着陆与折叠航路 | [`zhuxing`](games/zhuxing) |
| [尘暴突围](https://jadeejacson.github.io/neon-drift-gp/games/duststorm-breakout/) | 沙漠车旅生存与远征 | [`duststorm-breakout`](games/duststorm-breakout) |
| [RANGE 靶场](https://jadeejacson.github.io/neon-drift-gp/games/range/) | 多模式射击游戏与关卡编辑 | [`range`](games/range) |
| [BREACH](https://jadeejacson.github.io/neon-drift-gp/games/breach/) | 结构破坏模拟与解压模式 | [`breach`](games/breach) |

## 本地运行

在仓库根目录启动静态服务器，然后打开 [本地大厅](http://127.0.0.1:4177/)。

```sh
python -m http.server 4177 --bind 127.0.0.1
```

《海风邮局》可以直接打开游戏目录里的 `index.html`。需要可单独携带的 HTML 时，运行 `node games/seabreeze/pack.cjs`，在同目录打开生成的 `海风邮局.html`。模拟测试使用 `node games/seabreeze/tests/flight.test.cjs`。

## 仓库布局

- 根目录的 [`index.html`](index.html) 是游戏大厅。GitHub Pages 从 `main` 的根目录部署。
- 每个游戏的入口是 `games/<游戏目录>/index.html`。部分目录还带源码、构建脚本或历史版本，见各游戏 README。
- 《黑冰协议》和《零日》从各自的源码仓构建。集合里的游戏 README 记录了发布对应的源码提交。
- 早期 Godot Web 作品可在[下架前的版本](https://github.com/JadeeJacson/neon-drift-gp/tree/8f4fa6c227d024fe392eff3b619564717eb6c43f/games)查看。
