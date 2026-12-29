/* ==========================================================================
   SunDesign — 动效与交互行为
   1) 显示增长：数值滚动（[data-count]）+ 进度条生长（.bar > i[data-value]）
      缓动：前期加速、后期减速（S 曲线），与 CSS --ease-grow 一致
   2) 列表切换：[data-switch] 列表内点击 .list-item 平滑移交 active
   3) 弹窗：[data-modal-open] 打开 / [data-modal-close] 关闭，
      遮罩淡入 + 对话框缩放渐入，禁止闪现
   数值用法：
     <span class="num" data-count="98.6" data-decimals="1">98.6</span>%
     <div class="bar"><i data-value="62" style="width:62%"></i></div>
   可选属性：
     data-decimals  小数位（默认 0）
     data-sep       千分位逗号（存在即生效）
   脚本加载后自动观察视口；元素「显示时」从 0 增长到目标值。
   切换面板后可手动重放：UIFX.replay(panelEl)。
   ========================================================================== */
(function () {
  'use strict';

  var EASE = bezier(0.65, 0, 0.35, 1); /* 前期加速、后期减速 */
  var DUR_COUNT = 900;
  var reduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 三次贝塞尔求值（与 CSS cubic-bezier 同一曲线） */
  function bezier(x1, y1, x2, y2) {
    function A(a1, a2) { return 1 - 3 * a2 + 3 * a1; }
    function B(a1, a2) { return 3 * a2 - 6 * a1; }
    function C(a1) { return 3 * a1; }
    function calc(t, a1, a2) { return ((A(a1, a2) * t + B(a1, a2)) * t + C(a1)) * t; }
    function slope(t, a1, a2) { return 3 * A(a1, a2) * t * t + 2 * B(a1, a2) * t + C(a1); }
    return function (x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      var t = x;
      for (var i = 0; i < 6; i++) {
        var s = slope(t, x1, x2);
        if (s === 0) break;
        t -= (calc(t, x1, x2) - x) / s;
      }
      return calc(t, y1, y2);
    };
  }

  /* 数值格式化：小数位 + 可选千分位 */
  function fmt(el, v) {
    var dec = parseInt(el.getAttribute('data-decimals') || '0', 10) || 0;
    var s = v.toFixed(dec);
    if (el.hasAttribute('data-sep')) {
      var parts = s.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      s = parts.join('.');
    }
    return s;
  }

  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (!isFinite(target)) return;
    if (reduced) {
      el.textContent = fmt(el, target);
      return;
    }
    var token = (el.__fxToken = (el.__fxToken || 0) + 1);
    var t0 = null;
    function frame(ts) {
      if (token !== el.__fxToken) return; /* 已被重放打断 */
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / DUR_COUNT);
      el.textContent = fmt(el, target * EASE(p));
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = fmt(el, target);
    }
    el.textContent = fmt(el, 0);
    requestAnimationFrame(frame);
  }

  function growBar(el) {
    var target = parseFloat(el.getAttribute('data-value'));
    if (!isFinite(target)) return;
    if (reduced) {
      el.style.width = target + '%';
      return;
    }
    el.style.width = '0%';
    void el.offsetWidth; /* 强制回流，保证从 0 生长而非闪现 */
    el.style.width = target + '%';
  }

  function collect(root) {
    return {
      counts: root.querySelectorAll('[data-count]'),
      bars: root.querySelectorAll('.bar > i[data-value]'),
    };
  }

  /* 预置初始态：同步执行（首帧绘制前），避免先闪现终值 */
  function prime(root) {
    if (reduced) return;
    var t = collect(root);
    Array.prototype.forEach.call(t.counts, function (el) {
      el.textContent = fmt(el, 0);
    });
    Array.prototype.forEach.call(t.bars, function (el) {
      el.style.width = '0%';
    });
  }

  /* 重放：面板每次显示时再次增长（元素切换场景） */
  function replay(root) {
    root = root || document;
    if (reduced) return;
    var t = collect(root);
    Array.prototype.forEach.call(t.counts, countUp);
    Array.prototype.forEach.call(t.bars, growBar);
  }

  /* 视口观察：元素首次进入视野时触发增长 */
  function watch(root) {
    var t = collect(root);
    var items = Array.prototype.slice.call(t.counts).concat(
      Array.prototype.slice.call(t.bars)
    );
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        if (el.hasAttribute('data-count')) countUp(el);
        else growBar(el);
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          io.unobserve(el); /* 只在首次显示时增长 */
          if (el.hasAttribute('data-count')) countUp(el);
          else growBar(el);
        });
      },
      { threshold: 0.1 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     列表切换：点击平滑移交 active（背景/文字色由 CSS 过渡）
     ------------------------------------------------------------------ */
  function bindList(root) {
    var lists = root.querySelectorAll('[data-switch]');
    Array.prototype.forEach.call(lists, function (list) {
      if (list.__fxListBound) return;
      list.__fxListBound = true;
      list.addEventListener('click', function (e) {
        var item = e.target.closest ? e.target.closest('.list-item') : null;
        if (!item || !list.contains(item)) return;
        if (item.classList.contains('is-active')) return;
        var prev = list.querySelector('.list-item.is-active');
        if (prev) {
          prev.classList.remove('is-active');
          prev.removeAttribute('aria-current');
        }
        item.classList.add('is-active');
        item.setAttribute('aria-current', 'true');
      });
    });
  }

  /* ------------------------------------------------------------------
     弹窗：遮罩淡入 + 对话框缩放渐入；关闭走 visibility 延迟，禁止闪现
     ------------------------------------------------------------------ */
  var openStack = [];
  var lastFocus = null;

  function openModal(id) {
    var modal = document.getElementById(id);
    if (!modal || modal.classList.contains('is-open')) return;
    if (!openStack.length) {
      lastFocus = document.activeElement;
      document.body.style.overflow = 'hidden'; /* 锁滚动 */
    }
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    openStack.push(modal);
    var dialog = modal.querySelector('.modal-dialog');
    if (dialog) {
      var focusEl = dialog.querySelector('[autofocus], button, input, select, textarea');
      if (focusEl) focusEl.focus();
    }
  }

  function closeModal(modal) {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    openStack = openStack.filter(function (m) { return m !== modal; });
    if (!openStack.length) {
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
      lastFocus = null;
    }
  }

  function bindModal(root) {
    if (root.__fxModalBound) return;
    root.__fxModalBound = true;

    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-modal-open], [data-modal-close]') : null;
      if (t) {
        if (t.hasAttribute('data-modal-open')) {
          e.preventDefault();
          openModal(t.getAttribute('data-modal-open'));
        } else {
          e.preventDefault();
          closeModal(t.closest('.modal'));
        }
        return;
      }
      /* 点击遮罩关闭（仅限自身点击，冒泡到内部不触发） */
      if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target.closest('.modal'));
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && openStack.length) {
        closeModal(openStack[openStack.length - 1]);
      }
    });
  }

  /* ------------------------------------------------------------------
     矢量图标：与所在父元素高度一致（1:1 方形）
     .icon 带 contain: size，不参与父元素尺寸计算，故无循环依赖
     ------------------------------------------------------------------ */
  function fitIcon(el) {
    var parent = el.parentElement;
    if (!parent) return;
    var cs = getComputedStyle(parent);
    var h = parent.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    if (!isFinite(h) || h <= 0) return;
    el.style.width = h + 'px';
    el.style.height = h + 'px';
  }

  function fitIcons(root) {
    var icons = root.querySelectorAll('.icon');
    Array.prototype.forEach.call(icons, function (el) {
      fitIcon(el);
      if (!el.__fxIconRO && typeof ResizeObserver === 'function') {
        el.__fxIconRO = new ResizeObserver(function () { fitIcon(el); });
        el.__fxIconRO.observe(el.parentElement);
      }
    });
  }

  function init() {
    prime(document);
    watch(document);
    bindList(document);
    bindModal(document);
    fitIcons(document);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.UIFX = {
    replay: replay,
    openModal: openModal,
    closeModal: closeModal,
    fitIcons: fitIcons,
  };
})();
