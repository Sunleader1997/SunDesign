# SunDesign — 亮色 · 圆角 · 卡片 · 莫兰迪

> 风格定位：**莫兰迪功能主义**（Morandi Functional Minimalism）——
> 瑞士国际主义排版 + Rams 功能主义的当代工具型界面风格。莫兰迪暖灰为体，
> 强调色只留给「功能」（错误/警告）；视线由排版层级与深色块引导，而不是颜色。

基于 Tailwind 思路的前端 UI 样式参考。作为今后所有前端界面的视觉基准：
**只做亮色、莫兰迪配色、圆角、卡片化、零描边阴影悬浮、全屏布局
（header/content/footer，content 内部滚动、全局无滚动条）、三级文字、hover 显隐、丝滑过渡。**

## 在线演示

**https://sunleader1997.github.io/SunDesign/** —— GitHub Pages 自动部署
（由 `.github/workflows/pages.yml` 从 `skills/sundesign-ui/demo/` 构建，push main 即更新）。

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
2. **圆角** —— 统一圆角四档（6 / 10 / 14 / 20），禁止胶囊按钮、正圆标签。
3. **零描边** —— 元素一律不加 border，层次全靠阴影（轻影 → 悬浮抬升 → 聚焦光环）。
4. **卡片化** —— 内容一律装进卡片；卡片之间用**底部阴影**分层，不堆边框。
5. **全屏布局** —— 铺满视口，header / content / footer 三段定死，content 内部滚动，全局无滚动条。
6. **视线优先级** —— 文字按「重点 / 次要 / 可忽略」三级规划，引导用户视线。
7. **静止即安静** —— 可忽略内容默认不占视觉，hover 才显现。
8. **丝滑过渡** —— 任何状态切换走 opacity 过渡（180–320ms），**禁止闪现**。
9. **取景角标分区** —— 父子组件分区用圆角取景角标标记，不叠加完整边框。
10. **头部锚点** —— 组件标题左侧放深色小矩形，引导视线落点。

## 2 · 色彩

一条莫兰迪暖灰轴，低饱和。雾蓝深色承担「块 / active / 强调」语义。

| 令牌 | 值 | 语义 |
| --- | --- | --- |
| `--bg` | `#f1ede8` | 页面底色 |
| `--surface` | `#fbf9f6` | 卡片表面 |
| `--surface-2` | `#ece7e1` | 悬浮底 / 次级面板 |
| `--surface-3` | `#e2dcd4` | 按压底 / 进度槽 |
| `--line` | `#e4ded6` | 发丝分隔线（阴影画线用色，元素不描边） |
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
| `--warn` | `#9a7640` | 警告文字 / 图标 |
| `--warn-bg` | `#f0e8d7` | 警告警示块浅底 |

## 3 · 文字层级（视觉规划三级）

| 级别 | 样式 | 职责 | 类 |
| --- | --- | --- | --- |
| **L1 重点** | 700 加粗黑体 + `--ink-1`，字距 `-0.012em` | 主结论、数字、标题 —— 引导视线 | `.t-lead` |
| **L2 次要** | 400 常规 + `--ink-2` | 辅助说明、元信息、单位 | `.t-sub` |
| **L3 可忽略** | 400 + `--ink-3`，默认 `opacity: 0` | 次要按钮、操作、编号 —— **仅 hover 显现** | `.t-ghost` / `.t-muted` |

字号仅 6 档，不设中间值：`11 / 12 / 13.5 / 16 / 20 / 26`（`.t-xs .t-sm .t-base .t-lg .t-xl .t-2xl`）。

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

## 4 · 布局 · 全屏 App Shell

界面铺满视口（`100dvh`），三段定死布局，**滚动只发生在 content 内部**：

| 类 | 角色 | 样式 |
| --- | --- | --- |
| `.app` | 骨架容器 | `grid-template-rows: auto minmax(0,1fr) auto` + `overflow: hidden` |
| `.app-header` | 顶部区 | `--surface` 底 + `--shadow-card` 向下投影 |
| `.app-content` | 内容区（唯一滚动区） | `overflow-y: auto` + `overscroll-behavior: contain` |
| `.app-footer` | 底部区 | `--surface` 底 + 顶边发丝线 |

```html
<div class="app">
  <header class="app-header">…</header>
  <main class="app-content">…仅这里滚动…</main>
  <footer class="app-footer">…</footer>
</div>
```

**滚动条全局消除**：`scrollbar-width: none` + webkit 清零（见 ui-style.css 基础层），
滚动能力保留（滚轮 / 触控 / 键盘）；禁止页面级长滚动与双滚动条。

### 滚动收起（Collapse Header）

header 过高（hero 型）时启用**滚动收起**：滚动到顶部显示完整内容，触发滚动后自动收起为
关键信息条，回顶自动展开 —— 全程丝滑过渡，禁止闪现或高度跳变。

```html
<header class="app-header" data-collapse>
  <div class="collapse-view">…完整内容（hero）…</div>
  <div class="collapse-bar">…关键信息：标题 + 高频信息 + hover 操作…</div>
</header>
```

| 规则 | 取值 |
| --- | --- |
| 触发 | `.app-content` 滚出 `16px` 收起，回顶展开（`ui-motion.js` 自动绑定） |
| 显隐 | `.collapse-view` 淡出上移 / `.collapse-bar` 淡入下移，240ms 交叉过渡，`visibility` 延迟收尾 |
| 高度 | 实测 px 过渡 320ms（auto→px 不可插值，先钉住再过渡）；展开完成回归 auto |
| 内容 | 收起条只放**关键信息**（标题、安装命令、高频操作）；次要操作用 `.t-ghost` hover 显现 |

- `.collapse-bar` 只用 `top/left/right` 定位（高度取内容），`.collapse-view` 保持 `flex: 0 0 auto`；
  两个类已按此实现，直接套用即可。
- 收起容器 `overflow: hidden`，内部不要放浮层。

## 5 · 卡片 · 阴影 · 圆角

圆角四档，禁止胶囊/正圆：

| 令牌 | 值 | 用途 |
| --- | --- | --- |
| `--radius-xs` | `6px` | chip / 指示条 / 进度条（超高元素钳制为胶囊端） |
| `--radius-sm` | `10px` | 控件：按钮 / 输入框 / 列表项 |
| `--radius-md` | `14px` | 面板：卡片 / 菜单浮层 / 警示块 |
| `--radius-lg` | `20px` | 大件：弹窗 / 大面板 |

卡片阴影**只往下打**，靠底部的浓度差区分区域，四面不加等权重边框：

| 类 | 阴影 | 用途 |
| --- | --- | --- |
| `.card` | `shadow-card` | 默认卡片（hover 加深，**不平移**） |
| `.card:hover` | `shadow-card-hover` | 悬浮感 |
| `.card-pop` | `shadow-pop` | 浮层 / 菜单 / 弹出卡 |
| `.card-ruled` | `shadow-card` + `inset 0 4px 0` | 贴顶深色条变体（自动贴合圆角） |

```css
--shadow-card:       0 1px 0 rgba(74,69,62,.05), 0 18px 32px -22px rgba(74,69,62,.22);
--shadow-card-hover: 0 1px 0 rgba(74,69,62,.07), 0 22px 40px -22px rgba(74,69,62,.28);
--shadow-pop:        0 1px 0 rgba(74,69,62,.06), 0 26px 52px -18px rgba(74,69,62,.3);
```

### 头部深色块（视觉引导）

- `.head-block` —— 标题左侧 **纵向** 深色矩形，**高度 = 2em（两倍相邻文字字高）**，宽度取 `0.6em`
  （配 `.t-base` 标题即约 `8×27px`；小变体 `.head-block-sm` 取 `0.5em × 1em`，配 `.t-sm` 即 `6×12px`）。
- `.card-ruled` —— 贴卡片顶部通栏 `4px` 深色条（inset 阴影绘制），用于需要更强锚点的组件。
- 全节标题同理：`.section-bar`（`0.5em × 1em`，配 `.t-lg` 即 `8×16px`）。
- 尺寸一律用 em 换算，随旁边文字字号缩放。

两种变体同用雾蓝主色，不引入其他彩色；一块卡片只用一种。

## 6 · 相机角标（父子区域划分）

父组件内部需要再分区、又不想叠加边框时，给子区域加**圆角取景角标**：

| 类 | 规格 | 用途 |
| --- | --- | --- |
| `.cam-frame` | `12×12px` 圆角角标（描边 1.5px，内缩 3px） | 常规子区域 |
| `.cam-frame-strong` | `16×16px`（描边等比约 2px） | 强调嵌套层级 |
| `.cam-frame-light` | 白色角标 | 深色底上的子区域 |

- 角标是「取景」语义：只在真正需要划分视觉区域时使用，避免满屏框线。
- 技术上用伪元素 + SVG 圆角 L 形蒙版绘制（描边粗细随 `--corner-w` 等比缩放）——
  **cam-frame 元素自身不要再占用 `::before/::after`**；容器圆角建议 ≤ `--radius-xs`。

## 7 · 列表 · 状态

| 状态 | 样式 |
| --- | --- |
| 默认 | 透明底，条目间 1px 发丝线（两端内缩一个圆角） |
| hover | `--surface-2` 底 |
| active | **`--block` 深色背景 + 反白文字**，左侧 `.item-mark` 白色指示条 |
| active + hover | `--block-2`（active 后仍保留悬浮反馈） |

发丝线不出现在 active 条目边界上，避免深色块边缘闪线。

### 行尾信息 · hover 替换槽（`.swap`）

行尾的次要信息（如时间、状态）与隐藏信息（如版本号、规格）**叠放同一格、右对齐**：
静止显示次要信息，容器 hover 时两者交叉替换 —— 右缘始终对齐。

```html
<span class="swap">
  <span class="t-sub t-sm swap-out">2 小时前</span>   <!-- 静止显示，hover 淡出 -->
  <span class="t-ghost mono">v2.4.0</span>           <!-- hover 淡入，接替同槽位 -->
</span>
```

- `.swap` 是 `inline-grid`（`justify-items: end` + `margin-left: auto`），子元素 `grid-area: 1/1` 叠放。
- **禁止把隐藏信息直接追加在次要信息之后** —— 两段文字长度不一会把次要信息挤得右缘错位。
- 数据行 `.row` hover 底是圆角块（`--radius-sm`），所在容器左右留一个圆角级内边距，
  hover 块不贴容器边缘。

### 列表切换（active 移交）

- 深色背景与反白文字 180ms 交叉过渡；hover 底色同步过渡。
- 新 active 条目 `translateX(6px)→0` 240ms 滑入（`item-enter` 关键帧）。
- 左侧指示条 `.item-mark` 以 `scaleY(0→1)` 纵向展开，禁止瞬时出现。
- 容器加 `data-switch`，由 `ui-motion.js` 接管点击切换；全程无 `display` 切换。

## 8 · 表单 · 下拉（零描边）

控件一律无 border，**阴影三层**承担层次：

| 令牌 | 触发 | 视觉 |
| --- | --- | --- |
| `--shadow-field` | 静止 | 轻影（替代描边的存在感） |
| `--shadow-field-hover` | hover | 抬升 |
| `--shadow-field-focus` | focus | 光环（3px 雾蓝晕圈）+ 抬升 |

```css
--shadow-field:       0 1px 2px rgba(74,69,62,.07), 0 2px 8px -4px rgba(74,69,62,.12);
--shadow-field-hover: 0 2px 4px rgba(74,69,62,.08), 0 12px 24px -10px rgba(74,69,62,.22);
--shadow-field-focus: 0 0 0 3px rgba(94,109,120,.22), …hover 级抬升;
```

- `.input` 统一文本控件；次要按钮 `.btn-soft`（表面 + `--shadow-field`，hover 抬升 `translateY(-1px)`）；
  主按钮 `.btn-primary` / 危险按钮 `.btn-danger` 同样 hover 抬升。

### 下拉 · 禁用原生 select

原生 `<select>` 的弹层由系统绘制（macOS 为系统样式），**不受规范约束** —— 一律用
`.dropdown` 自绘（行为由 `ui-motion.js` 的 `data-dropdown` 绑定）：

```html
<div class="dropdown" data-dropdown>
  <button class="input dropdown-trigger" type="button" aria-haspopup="listbox" aria-expanded="false">
    <span class="dropdown-value">production</span>
  </button>
  <div class="menu" role="listbox">
    <button class="list-item is-active" type="button" role="option" data-value="production">
      <span class="item-mark"></span>
      <span class="t-lead t-sm dropdown-label">production</span>
    </button>
    <!-- 更多选项 -->
  </div>
</div>
```

| 交互 | 行为 |
| --- | --- |
| 点击触发器 | 开 / 合面板（同时只展开一个下拉） |
| 点选选项 | 切 `.is-active`、回填 `.dropdown-value`、写 `data-value`，关闭并聚焦触发器 |
| 外部点击 / ESC / Tab | 关闭（ESC 关闭后焦点回触发器） |
| ↑ / ↓ | 在选项间移动焦点，Enter / 空格走按钮原生 click 选中 |

- 触发器 = `.input` + 内置换色 caret；面板 = `.menu`（`--shadow-pop`），贴触发器下方 6px、
  淡入淡出 240ms + `visibility` 延迟收尾，禁止闪现；超长列表 `max-height: 280px` 内部滚动。
- 默认展开态在容器加 `is-open`（demo §6 的示例即默认展开）。

## 9 · 交互与过渡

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
  打开时锁定 body 与 `.app-content` 滚动并移入焦点，关闭后恢复。
- 弹窗内容可含警示块 / 语义色（错误确认用 `btn-danger`）。

## 10 · 元件清单（`ui-style.css`）

```
.app .app-header .app-content .app-footer   全屏布局（content 内部滚动）
[data-collapse] .collapse-view .collapse-bar  顶部收起（滚动后收起为关键信息条）
.t-lead .t-sub .t-muted          文字三级
.t-xs ~ .t-2xl                   字号档
.t-ghost + .group                hover 显现
.swap .swap-out                  行尾信息 hover 替换槽（叠放右对齐，交叉替换）
.fade-swap .is-hidden .is-visible  交叉切换
.card .card-pop .card-ruled      卡片（阴影分层 / 浮层 / 贴顶深色条）
.head .head-block .head-block-sm 头部深色块
.cam-frame[-light|-strong]       相机角标（圆角，伪元素 + SVG 蒙版）
.list .list-item .is-active .item-mark  列表（发丝线分隔，内缩一个圆角）
.btn-primary .btn-soft .btn-ghost      按钮（阴影三层 / 悬浮抬升）
.chip .chip-dark                 标签
.tabs .tab                       标签页（深色块下划线滑入）
.field .input                    表单（零描边，轻影→抬升→光环；触发器内置 caret）
.dropdown .dropdown-trigger .dropdown-value  自定义下拉（禁用原生 select）
.menu                            下拉浮层（shadow-pop，配 .list-item 选项）
.row .row-actions                数据行（hover 圆角块 + 显现操作；容器留内边距）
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
[data-dropdown]                  自定义下拉容器（开合 / 点选 / ESC / 方向键）
.panel-dark                      深色面板
.section .section-head .section-bar    章节
.stack .cluster .spread .grid-2 .grid-3 .mono   布局工具
--radius-xs/sm/md/lg             圆角四档（6 / 10 / 14 / 20）
--shadow-field[-hover|-focus]    控件阴影三层（替代描边）
```

## 11 · Do / Don't

**✓** 亮色莫兰迪灰调一条轴；统一圆角四档；零描边、阴影三层（轻影/抬升/光环）；
卡片底部阴影分层、浮层 shadow-pop；铺满全屏 header/content/footer、content 内部滚动、
无滚动条；header 滚动后收起为关键信息条、回顶展开（丝滑过渡）；下拉用 `.dropdown` 自绘；
行尾次要信息与隐藏信息用 `.swap` 叠放、hover 交叉替换（右缘对齐）；数据行 hover 圆角块且不贴容器边缘；
`head-block` 引导视线；重点加粗黑体 / 次要浅色 / 忽略 hover 才现；
active 深色背景且有 hover 反馈；切换走 opacity 过渡 180–240ms；
错误/警告用语义色 + 矢量图标高亮警示；弹窗遮罩淡入、对话框缩放渐入。

**✗** 深色模式、渐变背景、装饰性彩色；胶囊按钮、正圆标签等过度圆角；
元素描边（input/按钮/浮层/卡片一律不加 border）；四面等权重边框或外发光；
页面级长滚动条 / 双滚动条；滚动收起高度跳变 / 交叉淡入淡出闪现；
原生 `<select>`（弹层走系统样式，不受规范约束）；隐藏信息直接追加在次要信息之后（右缘错位）；
全文字加粗或全文字浅色；次要操作常驻占位；
`display` 直切导致闪现；超过 320ms 的拖沓动效；语义色用于导航、标题或装饰。
