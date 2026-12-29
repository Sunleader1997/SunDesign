// SunDesign — Tailwind CSS 预设
// 亮色 · 单色 · 直角 · 卡片 · 底部阴影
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
//     --color-ink-1: #09090b;
//     --radius-*: initial; --radius: 0px;
//     --shadow-card: ...;
//   }
//
// 注意：本文件顶部注释必须用 // 行注释 —— 块注释遇到 glob 里的 */ 会提前闭合。

/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    // 直角：清空默认圆角
    borderRadius: {
      none: '0px',
      DEFAULT: '0px',
      sm: '0px',
      md: '0px',
      lg: '0px',
      xl: '0px',
      '2xl': '0px',
      '3xl': '0px',
      full: '0px',
    },

    extend: {
      colors: {
        bg: '#fafafa',
        surface: {
          DEFAULT: '#ffffff',
          2: '#f4f4f5',
          3: '#e9e9eb',
        },
        line: {
          DEFAULT: '#e6e6e8',
          strong: '#d4d4d8',
        },
        ink: {
          1: '#09090b', // 重点：加粗黑体
          2: '#6b6b74', // 次要：浅色辅助
          3: '#a1a1aa', // 可忽略：hover 才显现
        },
        block: {
          DEFAULT: '#131316', // 深色块 / active
          2: '#232328',
          on: '#fafafa',
        },
        // 严重信息语义色（唯一彩色例外：错误 / 警告）
        danger: {
          DEFAULT: '#dc2626',
          bg: '#fef2f2',
          line: '#fca5a5',
          hover: '#b91c1c',
        },
        warn: {
          DEFAULT: '#d97706',
          bg: '#fffbeb',
          line: '#fcd34d',
          hover: '#b45309',
        },
      },

      boxShadow: {
        // 只往下打：底部阴影区分区域
        card: '0 1px 0 rgba(9,9,11,0.03), 0 18px 32px -22px rgba(9,9,11,0.22)',
        'card-hover': '0 1px 0 rgba(9,9,11,0.05), 0 22px 40px -22px rgba(9,9,11,0.28)',
        pop: '0 1px 0 rgba(9,9,11,0.04), 0 26px 52px -18px rgba(9,9,11,0.3)',
        block: '0 14px 28px -16px rgba(9,9,11,0.35)',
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
        '.t-lead': { color: '#09090b', fontWeight: '700', letterSpacing: '-0.012em' },
        '.t-sub': { color: '#6b6b74', fontWeight: '400' },
        '.t-muted': { color: '#a1a1aa', fontWeight: '400' },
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
          background: '#ffffff',
          boxShadow:
            '0 1px 0 rgba(9,9,11,0.03), 0 18px 32px -22px rgba(9,9,11,0.22)',
          borderRadius: '0px',
        },
        '.head-block': {
          display: 'inline-block',
          width: '0.6em',
          height: '2em', // 高度 = 2 倍相邻文字字高
          fontSize: '13.5px',
          background: '#131316',
          flexShrink: '0',
        },
        '.head-block-sm': {
          display: 'inline-block',
          width: '0.5em',
          height: '1em',
          fontSize: '12px',
          background: '#131316',
          flexShrink: '0',
        },
        '.list-item.is-active': {
          background: '#131316',
          color: '#fafafa',
        },
        '.list-item.is-active:hover': {
          background: '#232328',
        },
      });

      // 相机四角（取景框）工具类：.cam-frame / .cam-frame-light / .cam-frame-strong
      const corner = (color, w, t) => ({
        backgroundImage: [
          `linear-gradient(${color} 0 0)`,
          `linear-gradient(${color} 0 0)`,
          `linear-gradient(${color} 0 0)`,
          `linear-gradient(${color} 0 0)`,
          `linear-gradient(${color} 0 0)`,
          `linear-gradient(${color} 0 0)`,
          `linear-gradient(${color} 0 0)`,
          `linear-gradient(${color} 0 0)`,
        ].join(','),
        backgroundPosition: [
          'left top', 'left top',
          'right top', 'right top',
          'left bottom', 'left bottom',
          'right bottom', 'right bottom',
        ].join(','),
        backgroundSize: [
          `${w} ${t}`, `${t} ${w}`,
          `${w} ${t}`, `${t} ${w}`,
          `${w} ${t}`, `${t} ${w}`,
          `${w} ${t}`, `${t} ${w}`,
        ].join(','),
        backgroundRepeat: 'no-repeat',
      });

      addUtilities({
        '.cam-frame': corner('#131316', '12px', '1.5px'),
        '.cam-frame-light': corner('#fafafa', '12px', '1.5px'),
        '.cam-frame-strong': corner('#131316', '16px', '2px'),
      });
    },
  ],
};
