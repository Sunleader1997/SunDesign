---
name: sundesign-ui
description: SunDesign UI 设计规范（亮色/莫兰迪/直角/卡片/三级文字/hover显隐/丝滑过渡）。按此规范构建或改造前端界面、套用组件与动效规则、引入设计令牌，以及用 driver.sh 截图预览验证样式。当用户提到 SunDesign、UI 设计规范/风格/样式规范、按规范做界面、截图预览此设计系统时使用。
---

# SunDesign UI

SunDesign 是「莫兰迪功能主义」UI 规范：亮色、莫兰迪暖灰、直角、卡片化、底部阴影分区、
三级文字、hover 显隐、语义色仅限错误/警告。本 skill 自带完整样式资产与截图驱动 ——
**驱动入口是 `skills/sundesign-ui/driver.sh`**（无头浏览器截图），设计资产在
`skills/sundesign-ui/assets/`，活演示在 `skills/sundesign-ui/demo/index.html`。
（安装到消费项目后，路径相对于 `.codebuddy/skills/sundesign-ui/`，同样自包含。）

## Prerequisites

已在 macOS + Microsoft Edge（无头模式）验证。自动探测顺序：Edge → Chrome →
Chromium 系；也可用环境变量强制指定：

```bash
export SUNDESIGN_BROWSER="/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
```

无构建步骤、无 npm 依赖 —— 演示页是纯静态 HTML + 两个文件（`ui-style.css`、`ui-motion.js`）。

## Run (agent path)

截图验证一律走 driver.sh（已内置 `--force-prefers-reduced-motion`，保证数值/进度条截到终值）：

```bash
bash skills/sundesign-ui/driver.sh shot /tmp/sundesign-shot.png    # 首屏：色彩 + 文字层级
bash skills/sundesign-ui/driver.sh modal /tmp/sundesign-modal.png  # 错误弹窗展开态
bash skills/sundesign-ui/driver.sh full /tmp/sundesign-full.png    # 整页（1280x5600）
```

改完样式后，用 `page` 模式截你自己的页面做回归对照：

```bash
bash skills/sundesign-ui/driver.sh page path/to/your-page.html /tmp/your-page.png 1200
```

| 命令 | 作用 |
| --- | --- |
| `shot [out]` | 演示页首屏，1280x1300 |
| `full [out]` | 演示页整页，1280x5600 |
| `modal [out]` | 临时把 `modal-danger` 置 `is-open` 后截 1280x900，临时文件即截即删 |
| `page <file-or-url> <out> [h]` | 截任意本地文件/URL，宽度固定 1280 |

截图产物直接落盘（默认 `/tmp/sundesign-*.png`），**用视觉检查它们**：
数值必须是终值（98.6%、2,481 等），active 列表项必须深底反白。

## 设计规范（构建 UI 时的强制规则）

完整令牌与组件类在 `assets/ui-style.css`（CSS 变量 + 类，Tailwind 无关可直接用）；
行为层在 `assets/ui-motion.js`。新建界面按以下规则，细节以 demo 为活参照。

**色彩**：一条莫兰迪暖灰轴（`--bg #f1ede8` → `--ink-1 #4a453e`），只做亮色。
彩色仅两个例外：`--danger #ac635c` / `--warn #9a7640`，只染错误/警告等严重信息
（文字、图标、徽标、浅底 `--danger-bg/--warn-bg`、危险按钮），禁止用于导航/标题/装饰。

**文字三级**：`.t-lead`（700 加粗黑体 + 暖深灰，重点，引导视线）→ `.t-sub`（400 浅灰，辅助）
→ `.t-ghost`（默认 `opacity:0`，仅 `.group` 容器 hover/focus-within 时淡入，隐藏时
`visibility` 延迟 180ms，禁止闪现）。字号仅 6 档：11 / 12 / 13.5 / 16 / 20 / 26。

**形状与层次**：全局 `border-radius: 0`（直角）。卡片 = 白底 + **只往下打**的阴影
（`--shadow-card`），区域间不堆边框。标题左侧放纵向深色块 `.head-block`
（`0.6em × 2em`，em 换算随字号缩放）作视觉锚点；父子分区用 `.cam-frame` 四角取景框。

**状态**：列表 `.list-item` hover → `--surface-2`；`.is-active` → `--block` 深底 + 反白
（`.t-lead` 必须显式反白，类内已处理），active 仍保留 hover 反馈；切换时新 active
`translateX(6px)→0` 滑入、指示条 `scaleY(0→1)` 展开。容器加 `data-switch` 即得此行为。

**动效**：统一 `cubic-bezier(.4,0,.2,1)`，180/240/320ms 三档；一切显隐/切换走
opacity 过渡，禁止 `display:none` 直切。数值/进度条「显示时」从 0 增长，
先加速后减速（`--ease-grow: cubic-bezier(.65,0,.35,1)`，900/700ms）：
`<span class="num" data-count="98.6" data-decimals="1">` / `.bar > i[data-value="62"]`。
弹窗 `.modal`：遮罩淡入 + 对话框 `translateY(10px) scale(.97)→0` 渐入，
`data-modal-open/close` 触发，ESC 关最上层，关时 `visibility` 延迟收尾。
图标（`.icon`）与父元素内容等高、1:1 方形 —— 由 `ui-motion.js` 的 `fitIcons()` 赋值。

**⚠ 警告图标**：警告 = 三角感叹号、错误 = 圆形感叹号，内联 SVG、`currentColor` 描边
（现成 markup 见 `demo/index.html` §10，直接拷贝）。

## 应用到新项目

```bash
mkdir -p /path/to/your-app
cp skills/sundesign-ui/assets/ui-style.css skills/sundesign-ui/assets/ui-motion.js /path/to/your-app/
```

HTML 里 `<link rel="stylesheet" href="ui-style.css">` + `<script src="ui-motion.js"></script>`
即可；用 Tailwind 的项目再把 `assets/tailwind.config.js` 挂进 presets：

```bash
node -e "const c=require('./skills/sundesign-ui/assets/tailwind.config.js'); console.log(c.theme.extend.colors.danger.DEFAULT)"
```

## Run (human path)

```bash
open skills/sundesign-ui/demo/index.html
```

浏览器直接打开活演示（11 个章节：色彩/文字/卡片/相机四角/列表/表单/综合/切换/弹窗/警示/速查）。
无头环境用上面的 driver.sh。

## Gotchas

- **无头截图里数值/进度条停在 0 或中途值** —— `--virtual-time-budget` 会把
  IntersectionObserver 通知挤到预算末尾，增长动效被截在起点。终值截图必须带
  `--force-prefers-reduced-motion`（driver.sh 已内置；这同时是无障碍降级路径）。
- **给 `.cam-frame` 元素设底色必须写 `background-color`** —— `background` 简写会重置
  `background-image`，四角取景框纹理直接消失。
- **新增组件时不要写无前缀的全局 `transition` 规则** —— 会盖住 `.t-ghost` / `.fade-swap`
  的 `visibility` 延迟，显隐出现闪现。ui-style.css 的通用过渡已用 `:where()` 降权，照此模式。
- **图标撑满父元素高度禁止用 `align-self:stretch + aspect-ratio`** —— 尺寸循环依赖会把
  行撑到 230px 巨型图标。正确做法：`.icon { contain: size }` 阻断参与父级尺寸计算，
  再由 `fitIcons()` 量父高赋值（已内置）。
- **反色容器里的 `.t-lead` 必须显式覆盖颜色** —— `.t-lead` 自带 `--ink-1` 近黑，
  `.is-active` / `.panel-dark` 只设容器 `color` 盖不住它，切 active 后重点文字会仍是深色。
- **`.group:hover .t-ghost` 用后代选择器，不要 `>`** —— 引导块/图标常隔一层 wrapper。
- **`tailwind.config.js` 顶部注释必须是 `//` 行注释** —— 块注释遇到 glob 里的 `*/`
  会提前闭合，`require()` 直接 SyntaxError（已修，勿改回）。

## Troubleshooting

- **截图里数值显示 0.0 / 0 / 中途值**：没带 `--force-prefers-reduced-motion`。走 driver.sh。
- **四角取景框不见了**：查 `.cam-frame` 元素是否被 `background` 简写覆盖（Gotchas 第 2 条）。
- **hover 次要操作不出现**：确认父容器有 `group` 类且选择器是后代匹配；
  `.t-ghost` 的 `visibility` 过渡是否被新样式覆盖。
- **巨型图标撑爆布局**：`.icon` 是否丢了 `contain: size`，或 `ui-motion.js` 未引入。
