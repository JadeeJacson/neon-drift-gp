# BREACH 单文件构建脚本（无第三方依赖）
# 用法：python build.py
# 读取 template.html + src/game.js + src/zen.js，
# 把 zen.js 注入 game.js IIFE 内部末尾（window.BREACH 注册之后），
# 内联生成离线单文件 BREACH-0.9.0.html。

import pathlib

ROOT = pathlib.Path(__file__).resolve().parent
TEMPLATE = ROOT / "template.html"
GAME = ROOT / "src" / "game.js"
ZEN = ROOT / "src" / "zen.js"
OUT = ROOT / "BREACH-0.9.0.html"

TITLE_OLD = "BREACH 0.8.2 / 对照实验场"
TITLE_NEW = "BREACH 0.9.0 / 爆破解压实验室"


def main() -> None:
    template = TEMPLATE.read_text(encoding="utf-8")
    game = GAME.read_text(encoding="utf-8")
    zen = ZEN.read_text(encoding="utf-8")

    # 防止游戏代码里出现 </script> 提前闭合标签
    for blob, name in ((game, "game.js"), (zen, "zen.js")):
        if "</script" in blob:
            raise SystemExit(f"{name} 含 </script>，会破坏单文件结构")
    if "{{GAME_SCRIPT}}" not in template:
        raise SystemExit("template.html 缺少 {{GAME_SCRIPT}} 占位符")

    # zen 注入点：game.js 末尾 IIFE 收口 "})();"
    tail = "})();"
    idx = game.rstrip("\r\n").rfind(tail)
    if idx < 0:
        raise SystemExit("game.js 末尾找不到 IIFE 收口 '})();'，注入失败")
    head = game[:idx].rstrip("\r\n")
    game_z = head + "\n\n/* ===== ZEN MODE 0.9.0 · 注入（build.py）===== */\n" + zen + "\n" + tail + "\n"

    out = template.replace("{{GAME_SCRIPT}}", game_z)
    if TITLE_OLD in out:
        out = out.replace(TITLE_OLD, TITLE_NEW)
    # Keep the checked-in offline bundle stable across Linux and Windows builds.
    out_bytes = out.replace("\r\n", "\n").replace("\n", "\r\n").encode("utf-8")
    OUT.write_bytes(out_bytes)
    print(f"built {OUT.name}: {len(out)} bytes (zen {len(zen)} bytes injected)")


if __name__ == "__main__":
    main()
