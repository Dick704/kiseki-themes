# Kiseki 社区主题注册表（`nerv-base/kiseki-themes`）

[English](./README.md) · **简体中文**

**[Kiseki Terminal v2](https://github.com/nerv-base/kiseki-terminal)** 官方社区主题市场索引（RFC-0006）。

> **工作原理**：只需提交**一个**极简 YAML 文件（`data/themes/<id>.yml`）的 PR 即可上架。合并后，你在自己仓库每次发布新 Release 或推送默认分支，CI 都会自动抓取、运行 `kiseki theme validate` 校验并更新市场索引，**无需再次提 PR**。

## 安装社区主题

```bash
# 搜索社区主题市场
kiseki gallery search --sort trending

# 通过短 ID 一键安装并启用
kiseki theme install <id> && kiseki use <id>

# 一键更新全部已安装的社区主题
kiseki theme update --all
```

也可以在 `kiseki`（交互式 TUI 选择器）中按 `Tab` 直接浏览并安装社区主题。

## 投稿你的主题

1. 本地生成脚手架并校验：
   ```bash
   kiseki theme init my-theme --with-shader
   kiseki theme validate ./my-theme
   ```
2. 将主题包推送到公开 GitHub 仓库（建议附带 `previews/preview.png` 实机终端截图）。
3. 提交仅包含 `data/themes/<id>.yml` 的 PR，**必填 `description.en` 与 `description.zh` 中英双语简介**——详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 已收录主题

<!-- BEGIN THEMES -->
- [**离恨烟** (`@dick704/lihenyan`)](https://github.com/dick704/kiseki-theme-lihenyan/tree/HEAD/theme) (dick704/kiseki-theme-lihenyan) — 离恨烟 · 水墨电影感终端主题：原画壁纸、冷灰青界面、黛蓝光标、暖金强调色与克制的实时墨雾 Shader。
- [`@iris-change/haavk-babel`](https://github.com/Iris-change/haavk-babel/tree/HEAD/haavk-babel) (Iris-change/haavk-babel) — 冰青与洋红勾勒暗夜巴别塔，露娜侦察箭划过全息塔顶。
- [`@iris-change/haavk-relink-light`](https://github.com/Iris-change/haavk-babel/tree/HEAD/haavk-relink-light) (Iris-change/haavk-babel) — 钛白底色搭配钴蓝建筑蓝图，露娜侦察箭掠过实验室视野。
- [**奶娃 · 深海** (`@iris-change/neva-abyss`)](https://github.com/Iris-change/neva-themes/tree/HEAD/neva-abyss) (Iris-change/neva-themes) — 潜艇探照灯扫过深海奶娃的脸，冰蓝色命令行映着漂浮的海雪。
- [**奶娃 · 天眼** (`@iris-change/neva-tianyan`)](https://github.com/Iris-change/neva-themes/tree/HEAD/neva-tianyan) (Iris-change/neva-themes) — 奶娃躺在群山间的射电望远镜里，静态壁纸搭配暖黄色提示符和银灰色文字。
- [**奶娃 · 云海** (`@iris-change/neva`)](https://github.com/Iris-change/neva-themes/tree/HEAD/neva) (Iris-change/neva-themes) — 金色奶娃浮出云海，暖金提示符搭配橄榄绿语法高亮。
- [**明日香** (`@zzstar101/asuka-langley`)](https://github.com/zzstar101/kiseki-theme-asuka-langley/tree/HEAD/theme) (zzstar101/kiseki-theme-asuka-langley) — 弐号機 明日香 · 绯红流光、碧蓝星瞳、4K 右下角构图壁纸、三档实时棱镜 Shader 与 EVA 明朝体。
- [**波奇酱 · 暖冬** (`@zzstar101/bocchi-winter`)](https://github.com/zzstar101/kiseki-theme-bocchi-winter/tree/HEAD/theme) (zzstar101/kiseki-theme-bocchi-winter) — 后藤独 暖冬 · 樱粉毛毯、冬夜窗雪三档跨端 Shader、蓝金星瞳与 Coding Agent 双栖支持。
- [`@zzstar101/eva-unit01`](https://github.com/zzstar101/kiseki-theme-eva-unit01/tree/HEAD/theme) (zzstar101/kiseki-theme-eva-unit01) — 特務機関 NERV 初号機 · 紫绿战术蓝图配色、初号机矢量线稿壁纸与 A.T. 立场动态 Shader。
- [**芙莉莲 · 苍月草** (`@zzstar101/frieren-bluemoon`)](https://github.com/zzstar101/kiseki-theme-frieren-bluemoon/tree/HEAD/theme) (zzstar101/kiseki-theme-frieren-bluemoon) — 葬送的芙莉莲 · 晴空苍月草、飘落花瓣与红宝石流光三档 Shader 浅色双栖主题。
- [**牧濑红莉栖 · 暮色** (`@zzstar101/makise-kurisu`)](https://github.com/zzstar101/kiseki-theme-makise-kurisu/tree/HEAD/theme) (zzstar101/kiseki-theme-makise-kurisu) — 牧濑红莉栖 暮色 · 秋叶原暮色余晖、绯栗发丝、灰蓝星瞳、4K 右下角壁纸、跨端三档动态光影 Shader 与全栈 Coding Agent 双栖主题。
- [**绫波丽** (`@zzstar101/rei-ayanami`)](https://github.com/zzstar101/kiseki-theme-rei-ayanami/tree/HEAD/theme) (zzstar101/kiseki-theme-rei-ayanami) — 零号機 绫波丽 · 雪瓷蓝墨线稿浅色双栖主题、4K 超分右上锚定壁纸、朗基努斯之枪×满月 Logo、三档实时泼墨 Shader 与 EVA 明朝体。
- [**圣夜初雪** (`@zzstar101/seiya-noel`)](https://github.com/zzstar101/kiseki-theme-seiya-noel/tree/HEAD/theme) (zzstar101/kiseki-theme-seiya-noel) — 圣夜初雪 · 极光雪镇、手捧星灯、翠青极光与三档飘雪流光双栖主题。
- [**八奈见杏菜** (`@zzstar101/yanami-anna`)](https://github.com/zzstar101/kiseki-theme-yanami-anna/tree/HEAD/theme) (zzstar101/kiseki-theme-yanami-anna) — 败犬蓝夏 · 八奈见杏菜深蓝波子汽水、实时上升气泡 Shader 与 4K 吃货物语（Pi 精调）。
<!-- END THEMES -->

## 免责声明与下架申诉

本注册表自动将通过校验的 GitHub 归档（含壁纸）镜像到 Cloudflare R2，下载失败时回退到 GitHub 的同一提交。各主题作者仍需对素材与许可证（`LICENSE` 与 `CREDITS.md`）负责。版权方可通过 [Takedown Issue 模板](.github/ISSUE_TEMPLATE/takedown.yml) 申请移除索引条目、镜像归档与缩略图。
