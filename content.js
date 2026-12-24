/* 视频倍速快进助手 - 内容脚本 (content script)
 * 交互（键盘与鼠标统一为「短按快进、长按加速」）：
 *   键盘：默认「右方向键」——短按快进 N 秒；按住 >=250ms 进入加速，松开恢复原倍速。
 *         加速键与快进键可设为同一个键。
 *   鼠标（默认开启，可关闭）：在视频画面内任意位置——
 *         按住左键 = 加速，松开恢复；轻点左键 = 快进 N 秒；
 *         点击右键 = 后退 N 秒；点击中键(滚轮) = 暂停 / 播放。
 * 适用于所有使用 HTML5 <video> 的视频网站。
 */
(() => {
  'use strict';

  const DEFAULTS = {
    speedKey: 'arrowright',  // 长按加速键
    speedValue: 3,           // 加速倍速
    seekKey: 'arrowright',   // 短按快进键（可与加速键相同）
    seekSeconds: 2,          // 每次快进/快退秒数
    mouseGesture: true       // 鼠标手势开关
  };

  const LONG_PRESS_MS = 250; // 长按判定阈值(ms)：达到视为加速，否则视为短按快进

  let config = { ...DEFAULTS };
  let boosting = false;      // 是否处于加速状态
  let savedRate = null;      // 加速前的原始倍速
  let boostedVideo = null;   // 正在被加速的 video

  let keyState = null;       // 键盘状态 { startTime, longFired, targetVideo, timer }
  let mouseState = null;     // 鼠标左键状态 { video, startX, startY, longFired, wasPaused, timer }
  let suppressClickUntil = 0;       // 手势处理后抑制原生 click/dblclick 的时间戳
  let suppressContextMenuUntil = 0; // 右键后退后抑制原生右键菜单的时间戳
  let suppressAuxUntil = 0;         // 中键点击后抑制原生 auxclick 的时间戳

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  function normalize(items) {
    const rawSpeed = parseFloat(items.speedValue);
    const rawSeek = parseFloat(items.seekSeconds);
    return {
      speedKey: String(items.speedKey || DEFAULTS.speedKey).toLowerCase(),
      speedValue: clamp(isNaN(rawSpeed) ? DEFAULTS.speedValue : rawSpeed, 1, 16),
      seekKey: String(items.seekKey || DEFAULTS.seekKey).toLowerCase(),
      seekSeconds: clamp(isNaN(rawSeek) ? DEFAULTS.seekSeconds : rawSeek, 0.1, 3600),
      mouseGesture: items.mouseGesture !== false
    };
  }

  function loadConfig() {
    try {
      chrome.storage.sync.get(DEFAULTS, (items) => {
        if (chrome.runtime.lastError) return;
        config = normalize(items);
      });
    } catch (e) { /* 非扩展环境，忽略 */ }
  }

  if (typeof chrome !== 'undefined' && chrome.storage) {
    loadConfig();
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'sync') return;
      const next = { ...config };
      if (changes.speedKey) next.speedKey = changes.speedKey.newValue;
      if (changes.speedValue) next.speedValue = changes.speedValue.newValue;
      if (changes.seekKey) next.seekKey = changes.seekKey.newValue;
      if (changes.seekSeconds) next.seekSeconds = changes.seekSeconds.newValue;
      if (changes.mouseGesture) next.mouseGesture = changes.mouseGesture.newValue;
      config = normalize(next);
    });
  }

  function isEditableTarget(el) {
    if (!el) return false;
    const tag = el.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (el.isContentEditable) return true;
    return false;
  }

  // 页面中「活动」视频：优先正在播放、可见、面积最大的 video
  function getActiveVideo() {
    const videos = Array.from(document.querySelectorAll('video'));
    if (videos.length === 0) return null;
    if (videos.length === 1) return videos[0];

    let best = null;
    let bestScore = -Infinity;
    for (const v of videos) {
      const rect = v.getBoundingClientRect();
      const width = Math.max(0, rect.width);
      const height = Math.max(0, rect.height);
      const style = window.getComputedStyle(v);
      let score = width * height;
      if (style.display === 'none' || style.visibility === 'hidden') {
        score = -1e12;
      } else {
        if (!v.paused) score += 1e9;
        if (v.ended) score -= 1e8;
      }
      if (score > bestScore) {
        bestScore = score;
        best = v;
      }
    }
    return best;
  }

  // 坐标 (x,y) 处最上层的活动视频
  function videoAt(x, y) {
    const videos = Array.from(document.querySelectorAll('video'));
    let best = null;
    let bestScore = -Infinity;
    for (const v of videos) {
      const r = v.getBoundingClientRect();
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) continue;
      const style = window.getComputedStyle(v);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      let score = Math.max(0, r.width) * Math.max(0, r.height);
      if (!v.paused) score += 1e9;
      if (score > bestScore) {
        bestScore = score;
        best = v;
      }
    }
    return best;
  }

  function matchKey(e, target) {
    if (!target) return false;
    const key = (e.key || '').toLowerCase();
    if (key === target) return true;
    if (e.code && e.code.toLowerCase() === 'key' + target) return true;
    return false;
  }

  function startBoost(video) {
    video = video || getActiveVideo();
    if (!video) return;
    if (boosting) return;
    boostedVideo = video;
    savedRate = Number.isFinite(video.playbackRate) ? video.playbackRate : 1;
    try {
      video.playbackRate = config.speedValue;
    } catch (e) {
      boostedVideo = null;
      savedRate = null;
      return;
    }
    boosting = true;
  }

  function stopBoost() {
    if (!boosting) return;
    boosting = false;
    const video = boostedVideo;
    const rate = savedRate;
    boostedVideo = null;
    savedRate = null;
    if (video) {
      try {
        video.playbackRate = rate != null ? rate : 1;
      } catch (e) { /* 视频可能已被移除 */ }
    }
  }

  function seekOn(video, delta) {
    video = video || getActiveVideo();
    if (!video) return;
    try {
      let t = video.currentTime + delta;
      if (Number.isFinite(video.duration)) t = clamp(t, 0, video.duration);
      else t = Math.max(0, t);
      video.currentTime = t;
    } catch (e) { /* 忽略 */ }
  }

  function ensurePlaying(video, wasPlaying) {
    if (!video || !wasPlaying) return;
    const tryPlay = () => {
      if (video.paused) {
        try {
          const p = video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch (e) { /* 忽略 */ }
      }
    };
    // 立即恢复，并在抑制原生点击的时间窗内多次补恢复，覆盖 pointerup/原生控件造成的暂停
    tryPlay();
    setTimeout(tryPlay, 0);
    setTimeout(tryPlay, 80);
    setTimeout(tryPlay, 250);
  }

  // 切换播放 / 暂停
  function togglePlay(video) {
    if (!video) return;
    try {
      if (video.paused || video.ended) {
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else {
        video.pause();
      }
    } catch (e) { /* 忽略 */ }
  }

  // ---------------- 键盘 ----------------
  function onKeyDown(e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (isEditableTarget(e.target)) return;

    const isSpeed = matchKey(e, config.speedKey);
    const isSeek = matchKey(e, config.seekKey);
    if (!isSpeed && !isSeek) return;

    const video = getActiveVideo();
    if (!video) return; // 无视频时放行，保留方向键等原生行为

    e.preventDefault();
    e.stopImmediatePropagation();

    if (keyState) return; // 忽略长按产生的 repeat
    keyState = {
      startTime: Date.now(),
      longFired: false,
      targetVideo: video,
      timer: setTimeout(() => {
        if (keyState) {
          keyState.longFired = true;
          startBoost(video);
        }
      }, LONG_PRESS_MS)
    };
  }

  function onKeyUp(e) {
    const isSpeed = matchKey(e, config.speedKey);
    const isSeek = matchKey(e, config.seekKey);
    if (!isSpeed && !isSeek) return;

    if (!keyState) {
      stopBoost();
      return;
    }
    const st = keyState;
    keyState = null;
    clearTimeout(st.timer);

    if (st.longFired) {
      stopBoost();               // 长按：结束加速，不快进
    } else if (matchKey(e, config.seekKey)) {
      seekOn(st.targetVideo || getActiveVideo(), +config.seekSeconds); // 短按：快进
    }
  }

  // ---------------- 鼠标手势 ----------------
  // 底部区域交给原生控制条
  function inControlBar(video, x, y) {
    const r = video.getBoundingClientRect();
    const zone = Math.min(64, Math.max(0, r.height) * 0.16);
    return y > r.bottom - zone;
  }

  function onMouseDown(e) {
    if (!config.mouseGesture) return;

    const video = videoAt(e.clientX, e.clientY);
    if (!video) return;
    // 仅在直接点中 <video> 时接管，避免破坏播放器自有按钮/覆盖层
    if (e.target && e.target !== video) return;
    if (inControlBar(video, e.clientX, e.clientY)) return;

    // 鼠标右键：后退 N 秒
    if (e.button === 2) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const wasPlaying = !video.paused;
      seekOn(video, -config.seekSeconds);
      ensurePlaying(video, wasPlaying);
      suppressContextMenuUntil = Date.now() + 400;
      return;
    }

    // 鼠标中键（点击滚轮）：暂停 / 播放切换
    if (e.button === 1) {
      e.preventDefault();
      e.stopImmediatePropagation();
      togglePlay(video);
      suppressClickUntil = Date.now() + 400; // 抑制随后的 click
      suppressAuxUntil = Date.now() + 400;   // 抑制中键 auxclick 默认行为
      return;
    }

    // 仅处理鼠标左键：按住 = 加速，轻点 = 快进
    if (e.button !== 0) return;
    if (mouseState) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    mouseState = {
      video, startX: e.clientX, startY: e.clientY, longFired: false,
      wasPaused: video.paused, // 记录手势前播放状态，结束后恢复，避免被误暂停
      timer: setTimeout(() => {
        if (mouseState) {
          mouseState.longFired = true;
          startBoost(video);
        }
      }, LONG_PRESS_MS)
    };
  }

  function onMouseUp(e) {
    if (!mouseState) return;
    if (e.button !== 0) return;
    const st = mouseState;
    mouseState = null;
    clearTimeout(st.timer);

    e.preventDefault();
    e.stopImmediatePropagation();

    const wasPlaying = st.wasPaused === false;
    const moved = Math.hypot(e.clientX - st.startX, e.clientY - st.startY) > 12;
    if (moved) {
      if (st.longFired) stopBoost(); // 拖拽动作取消手势
      ensurePlaying(st.video, wasPlaying);
      return;
    }

    if (st.longFired) {
      stopBoost();                   // 长按：结束加速，不快进
    } else {
      // 轻点左键：在视频内任意位置快进
      seekOn(st.video, +config.seekSeconds);
    }
    suppressClickUntil = Date.now() + 400; // 抑制随后的原生 click/dblclick
    ensurePlaying(st.video, wasPlaying);   // 手势前在播放则保持播放，不被暂停
  }

  function suppressIfNeeded(e) {
    if (Date.now() < suppressClickUntil && videoAt(e.clientX, e.clientY)) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }

  function suppressContextMenu(e) {
    if (Date.now() < suppressContextMenuUntil && videoAt(e.clientX, e.clientY)) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }

  function suppressAuxClick(e) {
    if (Date.now() < suppressAuxUntil && videoAt(e.clientX, e.clientY)) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }

  function resetAll() {
    if (keyState) { clearTimeout(keyState.timer); keyState = null; }
    if (mouseState) { clearTimeout(mouseState.timer); mouseState = null; }
    stopBoost();
  }

  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);
  window.addEventListener('mousedown', onMouseDown, true);
  window.addEventListener('mouseup', onMouseUp, true);
  window.addEventListener('click', suppressIfNeeded, true);
  window.addEventListener('dblclick', suppressIfNeeded, true);
  window.addEventListener('contextmenu', suppressContextMenu, true);
  window.addEventListener('auxclick', suppressAuxClick, true);

  window.addEventListener('blur', resetAll);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) resetAll();
  });
})();