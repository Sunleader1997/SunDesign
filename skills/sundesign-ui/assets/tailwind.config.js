// SunDesign — Tailwind CSS 预设
// 亮色 · 单色 · 圆角 · 卡片 · 阴影悬浮（零描边）
//
// 用法（Tailwind v3）：
//   // tailwind.config.js
//   module.exports = {
//     presets: [require('./tailwind.config.js')],
//     content: ['./src/**/*.{html,js,ts,jsx,tsx}'],
//   }
//
// 用法（Tailwind v4）：直接把下面 CSS 变量搬进 @theme { ... }
//   @import "tailwindcss";
//   @theme {
//     --color-ink-1: #4a453e;
//     --radius-sm: 10px; --radius-md: 14px; --radius-lg: 20px;
//     --shadow-card: ...;
//   }
//
// 注意：本文件顶部注释必须用 // 行注释 —— 块注释遇到 glob 里的 */ 会提前闭合。

/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    // 圆角四档：xs 6（chip/指示条）· sm 10（控件）· md 14（卡片/浮层）· lg 20（弹窗）
    // 禁止胶囊/正圆（rounded-full 请勿用于界面元素）
    borderRadius: {
      none: '0px',
      xs: '6px',
      sm: '10px',
      DEFAULT: '14px',
      md: '14px',
      lg: '20px',
      xl: '24px',
      '2xl': '28px',
      full: '9999px',
    },

    extend: {
      colors: {
        bg: '#f1ede8',
        surface: {
          DEFAULT: '#fbf9f6',
          2: '#ece7e1',
          3: '#e2dcd4',
        },
        line: {
          DEFAULT: '#e4ded6',
        },
        ink: {
          1: '#4a453e', // 重点：加粗黑体
          2: '#7e756a', // 次要：浅色辅助
          3: '#a99f92', // 可忽略：hover 才显现
        },
        block: {
          DEFAULT: '#5e6d78', // 深色块 / active
          2: '#6c7b86',
          on: '#f1ede8',
        },
        // 严重信息语义色（唯一彩色例外：错误 / 警告）
        danger: {
          DEFAULT: '#ac635c',
          bg: '#f1e3df',
          hover: '#93524c',
        },
        warn: {
          DEFAULT: '#9a7640',
          bg: '#f0e8d7',
          hover: '#825f31',
        },
      },

      boxShadow: {
        // 卡片只往下打：底部阴影区分区域
        card: '0 1px 0 rgba(74,69,62,0.05), 0 18px 32px -22px rgba(74,69,62,0.22)',
        'card-hover': '0 1px 0 rgba(74,69,62,0.07), 0 22px 40px -22px rgba(74,69,62,0.28)',
        pop: '0 1px 0 rgba(74,69,62,0.06), 0 26px 52px -18px rgba(74,69,62,0.3)',
        block: '0 14px 28px -16px rgba(94,109,120,0.4)',
        // 控件三层（替代描边）：静止轻影 → 悬浮抬升 → 聚焦光环
        field: '0 1px 2px rgba(74,69,62,0.07), 0 2px 8px -4px rgba(74,69,62,0.12)',
        'field-hover': '0 2px 4px rgba(74,69,62,0.08), 0 12px 24px -10px rgba(74,69,62,0.22)',
        'field-focus':
          '0 0 0 3px rgba(94,109,120,0.22), 0 2px 4px rgba(74,69,62,0.08), 0 12px 24px -10px rgba(74,69,62,0.22)',
        none: 'none',
      },

      fontFamily: {
        sans: [
          'Inter',
          'SF Pro Text',
          '-apple-system',
          'BlinkMacSystemFont',
          'PingFang SC',
          'Noto Sans SC',
          'Microsoft YaHei',
          'Segoe UI',
          'sans-serif',
        ],
        mono: ['SF Mono', 'JetBrains Mono', 'ui-monospace', 'Menlo', 'Consolas', 'monospace'],
      },

      fontSize: {
        // 仅 4 档，单调克制
        xs: ['11px', { lineHeight: '1.5', letterSpacing: '0.02em' }],
        sm: ['12px', { lineHeight: '1.55' }],
        base: ['13.5px', { lineHeight: '1.65' }],
        lg: ['16px', { lineHeight: '1.5', letterSpacing: '-0.01em' }],
        xl: ['20px', { lineHeight: '1.35', letterSpacing: '-0.015em' }],
        '2xl': ['26px', { lineHeight: '1.25', letterSpacing: '-0.02em' }],
      },

      fontWeight: {
        // L1 重点 = 700，L2/L3 = 400
        normal: '400',
        medium: '500',
        bold: '700',
      },

      letterSpacing: {
        tighter: '-0.02em',
        tight: '-0.012em',
        normal: '0',
        wide: '0.02em',
      },

      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
        brand: 'cubic-bezier(0.4, 0, 0.2, 1)',
        // 增长动效：前期加速、后期减速（S 曲线）
        grow: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },

      transitionDuration: {
        DEFAULT: '180ms',
        mid: '240ms',
        slow: '320ms',
        grow: '700ms',
        count: '900ms',
      },

      transitionProperty: {
        // 显隐一律 opacity/visibility，禁止 display 闪现
        reveal: 'opacity, visibility, transform',
      },

      opacity: {
        ghost: '0', // L3 默认值
      },

      spacing: {
        // 4px 基准
        0: '0px',
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        8: '32px',
        10: '40px',
        12: '48px',
      },
    },
  },

  plugins: [
    // 自定义组件类：与 ui-style.css 保持同一套语义
    function ({ addComponents, addUtilities }) {
      addComponents({
        '.t-lead': { color: '#4a453e', fontWeight: '700', letterSpacing: '-0.012em' },
        '.t-sub': { color: '#7e756a', fontWeight: '400' },
        '.t-muted': { color: '#a99f92', fontWeight: '400' },
        '.t-ghost': {
          opacity: '0',
          visibility: 'hidden',
          transition: 'opacity 180ms cubic-bezier(0.4,0,0.2,1), visibility 0s linear 180ms',
        },
        '.group:hover .t-ghost': {
          opacity: '1',
          visibility: 'visible',
          transition: 'opacity 180ms cubic-bezier(0.4,0,0.2,1), visibility 0s linear 0s',
        },
        '.card': {
          background: '#fbf9f6',
          boxShadow:
            '0 1px 0 rgba(74,69,62,0.05), 0 18px 32px -22px rgba(74,69,62,0.22)',
          borderRadius: '14px',
          border: '0',
        },
        // 零描边控件：静止轻影 → hover 抬升 → focus 光环（input / textarea / 下拉触发器）
        '.input': {
          background: '#fbf9f6',
          border: '0',
          borderRadius: '10px',
          boxShadow:
            '0 1px 2px rgba(74,69,62,0.07), 0 2px 8px -4px rgba(74,69,62,0.12)',
        },
        '.input:hover': {
          boxShadow:
            '0 2px 4px rgba(74,69,62,0.08), 0 12px 24px -10px rgba(74,69,62,0.22)',
        },
        '.input:focus': {
          outline: 'none',
          boxShadow:
            '0 0 0 3px rgba(94,109,120,0.22), 0 2px 4px rgba(74,69,62,0.08), 0 12px 24px -10px rgba(74,69,62,0.22)',
        },
        // 菜单浮层（下拉面板）：shadow-pop 抬升
        '.menu': {
          background: '#fbf9f6',
          border: '0',
          borderRadius: '14px',
          boxShadow:
            '0 1px 0 rgba(74,69,62,0.06), 0 26px 52px -18px rgba(74,69,62,0.3)',
          padding: '6px',
        },
        // 行尾信息 hover 替换槽：叠放同一格、右对齐，hover 交叉替换（右缘始终对齐）
        '.swap': {
          display: 'inline-grid',
          justifyItems: 'end',
          alignItems: 'center',
          marginLeft: 'auto',
          '& > *': { gridArea: '1 / 1' },
        },
        '.swap-out': {
          transition: 'opacity 180ms cubic-bezier(0.4,0,0.2,1), visibility 0s linear 0s',
        },
        '.group:hover .swap-out, .group:focus-within .swap-out': {
          opacity: '0',
          visibility: 'hidden',
          transition: 'opacity 180ms cubic-bezier(0.4,0,0.2,1), visibility 0s linear 180ms',
        },
        // 自定义下拉（禁用原生 select）：触发器 + .menu 面板，行为见 ui-motion.js [data-dropdown]
        '.dropdown': { position: 'relative' },
        '.dropdown-trigger': {
          display: 'flex',
          alignItems: 'center',
          textAlign: 'left',
          cursor: 'pointer',
          paddingRight: '30px',
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%237e756a' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 10px center',
          backgroundSize: '12px 12px',
        },
        '.dropdown .menu': {
          position: 'absolute',
          top: 'calc(100% + 6px)',
          left: '0',
          right: '0',
          zIndex: '20',
          maxHeight: '280px',
          overflowY: 'auto',
          opacity: '0',
          visibility: 'hidden',
          transform: 'translateY(4px)',
          transition:
            'opacity 240ms cubic-bezier(0.4,0,0.2,1), transform 240ms cubic-bezier(0.4,0,0.2,1), visibility 0s linear 240ms',
        },
        '.dropdown.is-open .menu': {
          opacity: '1',
          visibility: 'visible',
          transform: 'none',
          transition:
            'opacity 240ms cubic-bezier(0.4,0,0.2,1), transform 240ms cubic-bezier(0.4,0,0.2,1), visibility 0s linear 0s',
        },
        // 顶部收起：滚动后收起为关键信息条，行为见 ui-motion.js [data-collapse]
        '[data-collapse]': {
          overflow: 'hidden',
          transition: 'height 320ms cubic-bezier(0.4,0,0.2,1)',
        },
        '.collapse-view': {
          flex: '0 0 auto',
          transition:
            'opacity 240ms cubic-bezier(0.4,0,0.2,1), transform 240ms cubic-bezier(0.4,0,0.2,1), visibility 0s linear 0s',
        },
        '[data-collapse].is-collapsed .collapse-view': {
          opacity: '0',
          visibility: 'hidden',
          transform: 'translateY(-6px)',
          transition:
            'opacity 240ms cubic-bezier(0.4,0,0.2,1), transform 240ms cubic-bezier(0.4,0,0.2,1), visibility 0s linear 240ms',
        },
        '.collapse-bar': {
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '12px',
          padding: '10px 24px',
          opacity: '0',
          visibility: 'hidden',
          transform: 'translateY(6px)',
          transition:
            'opacity 240ms cubic-bezier(0.4,0,0.2,1), transform 240ms cubic-bezier(0.4,0,0.2,1), visibility 0s linear 240ms',
        },
        '[data-collapse].is-collapsed .collapse-bar': {
          opacity: '1',
          visibility: 'visible',
          transform: 'none',
          transition:
            'opacity 240ms cubic-bezier(0.4,0,0.2,1), transform 240ms cubic-bezier(0.4,0,0.2,1), visibility 0s linear 0s',
        },
        '.head-block': {
          display: 'inline-block',
          width: '0.6em',
          height: '2em', // 高度 = 2 倍相邻文字字高
          fontSize: '13.5px',
          background: '#5e6d78',
          borderRadius: '6px',
          flexShrink: '0',
        },
        '.head-block-sm': {
          display: 'inline-block',
          width: '0.5em',
          height: '1em',
          fontSize: '12px',
          background: '#5e6d78',
          borderRadius: '6px',
          flexShrink: '0',
        },
        '.list-item': {
          borderRadius: '10px',
        },
        '.row': {
          borderRadius: '10px', // 数据行 hover 圆角块（容器左右留一个圆角级内边距）
        },
        '.list-item.is-active': {
          background: '#5e6d78',
          color: '#faf7f2',
        },
        '.list-item.is-active:hover': {
          background: '#6c7b86',
        },
      });

      // 相机四角（取景角标）工具类：.cam-frame / .cam-frame-light / .cam-frame-strong
      // 圆角 L 形角标 = 伪元素 + SVG 蒙版（描边粗细随 w 等比缩放）；
      // cam-frame 元素自身不要再占用 ::before / ::after
      const svg = (d) =>
        `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='${d}' fill='none' stroke='%23000' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`;

      const corner = (color, w) => {
        const base = {
          content: '""',
          position: 'absolute',
          inset: '3px', // 内缩呼应容器圆角（--corner-inset）
          pointerEvents: 'none',
          background: color,
          'mask-repeat': 'no-repeat',
          '-webkit-mask-repeat': 'no-repeat',
          'mask-size': `${w} ${w}`,
          '-webkit-mask-size': `${w} ${w}`,
        };
        return {
          position: 'relative',
          '&::before': {
            ...base,
            'mask-image': `${svg('M0.75 11.25V4.75a4 4 0 0 1 4-4h6.5')}, ${svg('M11.25 11.25V4.75a4 4 0 0 0-4-4h-6.5')}`,
            '-webkit-mask-image': `${svg('M0.75 11.25V4.75a4 4 0 0 1 4-4h6.5')}, ${svg('M11.25 11.25V4.75a4 4 0 0 0-4-4h-6.5')}`,
            'mask-position': 'left top, right top',
            '-webkit-mask-position': 'left top, right top',
          },
          '&::after': {
            ...base,
            'mask-image': `${svg('M0.75 0.75V7.25a4 4 0 0 0 4 4h6.5')}, ${svg('M11.25 0.75V7.25a4 4 0 0 1-4 4h-6.5')}`,
            '-webkit-mask-image': `${svg('M0.75 0.75V7.25a4 4 0 0 0 4 4h6.5')}, ${svg('M11.25 0.75V7.25a4 4 0 0 1-4 4h-6.5')}`,
            'mask-position': 'left bottom, right bottom',
            '-webkit-mask-position': 'left bottom, right bottom',
          },
        };
      };

      addUtilities({
        '.cam-frame': corner('#5e6d78', '12px'),
        '.cam-frame-light': corner('#faf7f2', '12px'),
        '.cam-frame-strong': corner('#5e6d78', '16px'),
      });
    },
  ],
};
