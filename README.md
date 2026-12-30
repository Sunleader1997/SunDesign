# SunDesign — 亮色 · 直角 · 卡片 · 莫兰迪

> 风格定位：**莫兰迪功能主义**（Morandi Functional Minimalism）——
> 瑞士国际主义排版 + Rams 功能主义的当代工具型界面风格。莫兰迪暖灰为体，
> 强调色只留给「功能」（错误/警告）；视线由排版层级与深色块引导，而不是颜色。

基于 Tailwind 思路的前端 UI 样式参考。作为今后所有前端界面的视觉基准：
**只做亮色、莫兰迪配色、直角、卡片化、底部阴影分区、三级文字、hover 显隐、丝滑过渡。**

## 在线演示

**https://sunleader1997.github.io/SunDesign/** —— GitHub Pages 自动部署
（由 `.github/workflows/pages.yml` 从 `skills/sundesign-ui/demo/` 构建，push main 即更新）。

## 效果一览

![概览 · 色彩与文字层级](docs/overview.png)

![组件 · 卡片 / 相机四角 / 列表](docs/components.png)

![交互 · 表单 / 列表切换 / 弹窗触发](docs/interaction.png)

![弹窗 · 错误警示](docs/modal.png)

![严重信息警示 · 错误 / 警告](docs/alerts.png)

## 文件

| 文件 | 用途 |
| --- | --- |
| `skills/sundesign-ui/assets/ui-style.css` | 设计令牌 + 组件类（独立可用，无需构建） |
| `skills/sundesign-ui/assets/ui-motion.js` | 动效与交互行为（增长动效 / 列表切换 / 弹窗，可独立引用） |
| `skills/sundesign-ui/assets/tailwind.config.js` | Tailwind 预设（v3 `presets` 引入；v4 按注释搬进 `@theme`） |
| `skills/sundesign-ui/demo/index.html` | 样式参考演示页（浏览器直接打开） |
| `skills/sundesign-ui/SKILL.md` + `driver.sh` | Agent Skill：设计规范 + 截图驱动 |

## 作为 Skill 安装

整套设计规范打包为 Agent Skill，可直接装进你的项目：

```bash
npx skills add Sunleader1997/SunDesign
```

仓库中只有一个 skill（`sundesign-ui`），会自动选中安装；多 skill 时用
`-s sundesign-ui` 指定，`-g` 装到用户级（`~/.agents/skills/`）。

安装到 `.agents/skills/sundesign-ui/` 并自动接入 Claude Code 等主流 agent
（含 SKILL.md 设计规范、driver.sh 截图驱动、assets 样式资产、demo 活演示，自包含），
同时生成 `skills-lock.json` 记录来源，之后 `npx skills update` 可更新。

也可以用 `npx skill`（另一个工具）安装：

```bash
SKILL_BASE_URL=https://github.com/Sunleader1997/SunDesign/tree/main \
  npx skill skills/sundesign-ui
```

在 Claude Code 中克隆本仓库即可通过 `.claude/skills/sundesign-ui` 自动发现。

## 快速开始

```bash
# 直接看效果
open skills/sundesign-ui/demo/index.html

# 截图验证（无头）
bash skills/sundesign-ui/driver.sh shot /tmp/sundesign-shot.png

# Tailwind 项目接入
# tailwind.config.js
module.exports = {
  presets: [require('./skills/sundesign-ui/assets/tailwind.config.js')],
  content: ['./src/**/*.{html,js,ts,jsx,tsx}'],
}
```

---

## 1 · 设计原则

1. **亮色限定** —— 不做深色模式；只有一条莫兰迪暖灰轴，无装饰彩色。
2. **直角** —— 全局 `border-radius: 0`，不允许圆角、胶囊、椭圆。
3. **卡片化** —— 内容一律装进卡片；卡片之间用**底部阴影**分层，不堆边框。
4. **视线优先级** —— 文字按「重点 / 次要 / 可忽略」三级规划，引导用户视线。
5. **静止即安静** —— 可忽略内容默认不占视觉，hover 才显现。
6. **丝滑过渡** —— 任何状态切换走 opacity 过渡（180–320ms），**禁止闪现**。
7. **取景框分区** —— 父子组件分区用四角直角括号标记，不叠加完整边框。
8. **头部锚点** —— 组件标题左侧放深色小矩形，引导视线落点。

## 2 · 色彩

一条莫兰迪暖灰轴，低饱和。雾蓝深色承担「块 / active / 强调」语义。

| 令牌 | 值 | 语义 |
| --- | --- | --- |
| `--bg` | `#f1ede8` | 页面底色 |
| `--surface` | `#fbf9f6` | 卡片表面 |
| `--surface-2` | `#ece7e1` | 悬浮底 / 次级面板 |
| `--surface-3` | `#e2dcd4` | 按压底 / 进度槽 |
| `--line` | `#e4ded6` | 发丝分隔线 |
| `--line-strong` | `#d3cabf` | 输入框描边 |
| `--ink-1` | `#4a453e` | **重点**文字 |
| `--ink-2` | `#7e756a` | **次要**文字 |
| `--ink-3` | `#a99f92` | **可忽略**文字 / 占位符 |
| `--block` | `#5e6d78` | 雾蓝主色块 · active 背景 · 主按钮 |
| `--block-2` | `#6c7b86` | 深色 hover 态 |
| `--on-block` | `#faf7f2` | 深底上的文字 |

> 彩色仅允许出现在**数据可视化**与**严重信息警示（错误 / 警告）**两类场景，且优先用**深浅**而非色相。
> 语义色不用于装饰、导航或普通强调。

### 严重信息语义色（唯一彩色例外）

| 令牌 | 值 | 语义 |
| --- | --- | --- |
| `--danger` | `#ac635c` | 错误文字 / 图标 / 危险按钮 |
| `--danger-bg` | `#f1e3df` | 错误警示块浅底 |
| `--danger-line` | `#dcb8b1` | 错误描边 |
| `--warn` | `#9a7640` | 警告文字 / 图标 |
| `--warn-bg` | `#f0e8d7` | 警告警示块浅底 |
| `--warn-line` | `#dfcba1` | 警告描边 |

## 3 · 文字层级（视觉规划三级）

| 级别 | 样式 | 职责 | 类 |
| --- | --- | --- | --- |
| **L1 重点** | 700 加粗黑体 + `--ink-1`，字距 `-0.012em` | 主结论、数字、标题 —— 引导视线 | `.t-lead` |
| **L2 次要** | 400 常规 + `--ink-2` | 辅助说明、元信息、单位 | `.t-sub` |
| **L3 可忽略** | 400 + `--ink-3`，默认 `opacity: 0` | 次要按钮、操作、编号 —— **仅 hover 显现** | `.t-ghost` / `.t-muted` |

字号仅 4 档，不设中间值：`11 / 12 / 13.5 / 16 / 20 / 26`（`.t-xs .t-sm .t-base .t-lg .t-xl .t-2xl`）。

### L3 显现规范（禁止闪现）

```css
.t-ghost { opacity: 0; visibility: hidden;
  transition: opacity 180ms, visibility 0s linear 180ms; }  /* 隐藏延迟 */
.group:hover .t-ghost { opacity: 1; visibility: visible;
  transition: opacity 180ms, visibility 0s linear 0s; }     /* 显示立即 */
```

- 容器加 `.group`，内部 `.t-ghost` 在容器 hover / focus-within 时淡入。
- 隐藏时 `visibility` 延迟 180ms，与 opacity 同步结束，避免「消失后残影」或闪现。
- 触发范围是容器 hover，不是元素自身 hover（隐藏元素不可被指针命中）。

## 4 · 卡片 · 底部阴影

阴影**只往下打**，靠底部的浓度差区分区域，四面不加等权重边框。

| 类 | 阴影 | 用途 |
| --- | --- | --- |
| `.card` | `shadow-card` | 默认卡片 |
| `.card:hover` | `shadow-card-hover` | 悬浮抬升感 |
| `.card-pop` | `shadow-pop` | 浮层 / 菜单 / 弹出卡 |

```css
--shadow-card:       0 1px 0 rgba(9,9,11,.03), 0 18px 32px -22px rgba(9,9,11,.22);
--shadow-card-hover: 0 1px 0 rgba(9,9,11,.05), 0 22px 40px -22px rgba(9,9,11,.28);
--shadow-pop:        0 1px 0 rgba(9,9,11,.04), 0 26px 52px -18px rgba(9,9,11,.3);
```

### 头部深色块（视觉引导）

- `.head-block` —— 标题左侧 **纵向** 深色矩形，**高度 = 2em（两倍相邻文字字高）**，宽度取 `0.6em`
  （配 `.t-base` 标题即约 `8×27px`；小变体 `.head-block-sm` 取 `0.5em × 1em`，配 `.t-sm` 即 `6×12px`）。
- `.head-rule` —— 贴卡片顶部通栏 `4px` 深色条，用于需要更强锚点的组件。
- 全节标题同理：`.section-bar`（`0.5em × 1em`，配 `.t-lg` 即 `8×16px`）。
- 尺寸一律用 em 换算，随旁边文字字号缩放。

两种变体同用雾蓝主色，不引入其他彩色；一块卡片只用一种。

## 5 · 相机四角（父子区域划分）

父组件内部需要再分区、又不想叠加边框时，给子区域加**直角取景框四角**：

| 类 | 规格 | 用途 |
| --- | --- | --- |
| `.cam-frame` | `12×12px / 1.5px` 直角括号 | 常规子区域 |
| `.cam-frame-strong` | `16×16px / 2px` | 强调嵌套层级 |
| `.cam-frame-light` | 白色括号 | 深色底上的子区域 |

- 四角是「取景」语义：只在真正需要划分视觉区域时使用，避免满屏框线。
- 技术上用 8 条 `linear-gradient` 背景绘制，与背景色叠加而非互斥 ——
  **给 `.cam-frame` 元素设底色时必须用 `background-color`，不能用 `background` 简写**（会重置 `background-image` 导致四角丢失）。

## 6 · 列表 · 状态

| 状态 | 样式 |
| --- | --- |
| 默认 | 透明底，条目间 1px 发丝线 |
| hover | `--surface-2` 底 |
| active | **`--block` 深色背景 + 反白文字**，左侧 `.item-mark` 白色指示条 |
| active + hover | `--block-2`（active 后仍保留悬浮反馈） |

发丝线不出现在 active 条目边界上，避免深色块边缘闪线。

### 列表切换（active 移交）

- 深色背景与反白文字 180ms 交叉过渡；hover 底色同步过渡。
- 新 active 条目 `translateX(6px)→0` 240ms 滑入（`item-enter` 关键帧）。
- 左侧指示条 `.item-mark` 以 `scaleY(0→1)` 纵向展开，禁止瞬时出现。
- 容器加 `data-switch`，由 `ui-motion.js` 接管点击切换；全程无 `display` 切换。

## 7 · 交互与过渡

| 规则 | 取值 |
| --- | --- |
| 缓动 | `cubic-bezier(0.4, 0, 0.2, 1)` |
| 时长 | 180ms（颜色/显隐）· 240ms（位移/交叉切换）· 320ms（卡片阴影） |
| 显隐 | 一律 `opacity + visibility`，隐藏时延迟 `visibility` |
| 切换 | 交叉淡入淡出：`opacity + translateY(4px)`（`.fade-swap`） |
| **禁止** | `display: none/block` 直切、瞬时跳变、>320ms 动效 |
| 降级 | `prefers-reduced-motion` 时动效时长归零 |

### 增长动效（数值 / 进度条「显示时」）

数值元素与进度条出现时**从 0 增长到目标值**，速度曲线「前期加速、后期减速」（S 曲线）：

| 对象 | 缓动 | 时长 | 标记 |
| --- | --- | --- | --- |
| 数值滚动 | `--ease-grow` = `cubic-bezier(0.65, 0, 0.35, 1)` | 900ms | `<span class="num" data-count="98.6" data-decimals="1">` |
| 进度条生长 | 同上（CSS `width` 过渡） | 700ms | `.bar > i[data-value="62"]` |

- `data-decimals` 小数位（默认 0）；`data-sep` 千分位逗号；`.num` 用等宽数字防跳动。
- 触发时机：元素**首次进入视口**时（`IntersectionObserver`）；面板切换后可 `UIFX.replay(panel)` 重放。
- 初始值由脚本在首帧绘制前同步置 0，终值保留在 HTML 里（无 JS 也可读），不会闪现终值。
- `prefers-reduced-motion` 时直接显示终值，不做增长。

### 弹窗（Modal）

| 阶段 | 效果 | 时长 |
| --- | --- | --- |
| 打开 | 遮罩 `opacity 0→1`；对话框 `translateY(10px) scale(.97)→0` + 淡入 | 240ms |
| 关闭 | 反向播放，`visibility` 延迟收尾（禁止闪现） | 240ms |

- 结构：`.modal` > `.modal-backdrop` + `.modal-dialog`（`.head` / `.modal-body` / `.modal-foot`）。
- 行为（`ui-motion.js`）：`data-modal-open="id"` 打开、`data-modal-close` 关闭、ESC 关最上层、点遮罩关闭；
  打开时锁定页面滚动并移入焦点，关闭后恢复。
- 弹窗内容可含警示块 / 语义色（错误确认用 `btn-danger`）。

## 8 · 元件清单（`ui-style.css`）

```
.t-lead .t-sub .t-muted          文字三级
.t-xs ~ .t-2xl                   字号档
.t-ghost + .group                hover 显现
.fade-swap .is-hidden .is-visible  交叉切换
.card .card-pop                  卡片
.head .head-block .head-rule     头部深色块
.cam-frame[-light|-strong]       相机四角
.list .list-item .is-active .item-mark  列表
.btn-primary .btn-line .btn-ghost      按钮
.chip .chip-dark                 标签
.tabs .tab                       标签页（深色块下划线滑入）
.field .input                    表单
.row .row-actions                数据行（hover 显现操作）
.bar > i[data-value]             进度条（显示时生长，先加速后减速）
.num[data-count]                 数值（显示时滚动，先加速后减速）
.alert .alert-danger .alert-warn 警示块（语义色浅底 + 图标）
.icon .icon-warn .icon-danger    矢量图标（与父元素等高、1:1 方形，警告=三角感叹号）
                                 尺寸由 ui-motion.js fitIcons() 按父元素内容高度赋值
                                 （.icon 带 contain:size 不参与父级尺寸计算，避免循环依赖）
.chip-danger .chip-warn          语义徽标
.t-danger .t-warn .btn-danger    语义文字 / 危险按钮
.modal .modal-backdrop .modal-dialog  弹窗（遮罩淡入 + 缩放渐入）
[data-switch]                    列表切换容器
.panel-dark                      深色面板
.section .section-head .section-bar    章节
.stack .cluster .spread .grid-2 .grid-3 .mono   布局工具
```

## 9 · Do / Don't

**✓** 亮色莫兰迪灰调一条轴；`radius 0`；底部阴影分区；`head-block` 引导视线；
重点加粗黑体 / 次要浅色 / 忽略 hover 才现；active 深色背景且有 hover 反馈；
切换走 opacity 过渡 180–240ms；错误/警告用语义色 + 矢量图标高亮警示；
弹窗遮罩淡入、对话框缩放渐入。

**✗** 深色模式、渐变背景、装饰性彩色；圆角、胶囊按钮、椭圆标签；
四面等权重边框或外发光；全文字加粗或全文字浅色；次要操作常驻占位；
`display` 直切导致闪现；超过 320ms 的拖沓动效；语义色用于导航、标题或装饰。
