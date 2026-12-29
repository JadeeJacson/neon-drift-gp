# Neon Drift GP · 网页游戏集

Game Lab 的 13 款网页作品，包含霓虹漂移、海岛飞行、场景漫游和 Godot Web 游戏。[打开游戏大厅](https://jadeejacson.github.io/neon-drift-gp/)

**新作《海风邮局》**有三条航线。开水上飞机收邮票、给岛屿和渔船投信，返航后可保存成绩明信片。默认开启「挂号挑战」，每站先收邮票，再自行判断投信时机。也可以切到休闲档使用绿灯提示。[在线游玩](https://jadeejacson.github.io/neon-drift-gp/games/seabreeze/) · [操作与离线打包](games/seabreeze/README.md)

## 作品目录

| 游戏 | 内容 | 工程目录 |
| --- | --- | --- |
| [Neon Drift GP](https://jadeejacson.github.io/neon-drift-gp/games/neon-drift-gp/) | 街机漂移、杯赛、改装车库 | [`neon-drift-gp`](games/neon-drift-gp) |
| [海风邮局](https://jadeejacson.github.io/neon-drift-gp/games/seabreeze/) | 水上飞机、海岛投递、明信片 | [`seabreeze`](games/seabreeze) |
| [Tokyo Cityscape](https://jadeejacson.github.io/neon-drift-gp/games/tokyo-city/) | 东京街头驾驶与昼夜漫游 | [`tokyo-city`](games/tokyo-city) |
| [Solar Flight](https://jadeejacson.github.io/neon-drift-gp/games/solar-flight/) | 太阳系航行与导航任务 | [`solar-flight`](games/solar-flight) |
| [逐星 · 量子纪元](https://jadeejacson.github.io/neon-drift-gp/games/zhuxing/) | 微缩宇宙探索、着陆与折叠航路 | [`zhuxing`](games/zhuxing) |
| [Neon Dive](https://jadeejacson.github.io/neon-drift-gp/games/neon-dive/) | 横版深潜 Roguelite | [`neon-dive`](games/neon-dive) |
| [科幻机兵 FPS](https://jadeejacson.github.io/neon-drift-gp/games/mech-fps/) | 3D 机甲射击 | [`mech-fps`](games/mech-fps) |
| [圣旗 Arcane Roster](https://jadeejacson.github.io/neon-drift-gp/games/arcane-roster/) | 3D 自走棋与回合策略 | [`arcane-roster`](games/arcane-roster) |
| [Solar Wing 太阳之翼](https://jadeejacson.github.io/neon-drift-gp/games/solar-wing/) | 第三人称太空飞行射击 | [`solar-wing`](games/solar-wing) |
| [轨道防线 Orbital Line](https://jadeejacson.github.io/neon-drift-gp/games/orbital-line/) | 迷宫式 3D 塔防 | [`orbital-line`](games/orbital-line) |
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
- Godot Web 游戏的 `.wasm`、`.pck` 和配套脚本是网页运行所需的导出文件。更新游戏时应配套更新这些文件。
