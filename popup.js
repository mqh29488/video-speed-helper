'use strict';

const DEFAULTS = {
  speedKey: 'arrowright',
  speedValue: 3,
  seekKey: 'arrowright',
  seekSeconds: 2,
  mouseGesture: true
};

const KEY_LABELS = {
  ' ': '空格',
  space: '空格',
  arrowup: '↑',
  arrowdown: '↓',
  arrowleft: '←',
  arrowright: '→',
  enter: 'Enter'
};

const els = {
  speedValue: document.getElementById('speedValue'),
  seekSeconds: document.getElementById('seekSeconds'),
  speedKey: document.getElementById('speedKey'),
  seekKey: document.getElementById('seekKey'),
  mouseGesture: document.getElementById('mouseGesture'),
  form: document.getElementById('settings'),
  saveBtn: document.getElementById('saveBtn'),
  resetBtn: document.getElementById('resetBtn'),
  status: document.getElementById('status')
};

function formatKey(k) {
  if (!k) return '';
  const lower = String(k).toLowerCase();
  if (KEY_LABELS[lower]) return KEY_LABELS[lower];
  return String(k).length === 1 ? String(k).toUpperCase() : String(k);
}

function fillForm(cfg) {
  els.speedValue.value = cfg.speedValue;
  els.seekSeconds.value = cfg.seekSeconds;
  els.speedKey.value = formatKey(cfg.speedKey);
  els.speedKey.dataset.key = cfg.speedKey;
  els.seekKey.value = formatKey(cfg.seekKey);
  els.seekKey.dataset.key = cfg.seekKey;
  els.mouseGesture.checked = cfg.mouseGesture !== false;
}

function load() {
  chrome.storage.sync.get(DEFAULTS, (items) => {
    if (chrome.runtime.lastError) return;
    fillForm({
      speedValue: parseFloat(items.speedValue) || DEFAULTS.speedValue,
      seekSeconds: parseFloat(items.seekSeconds) || DEFAULTS.seekSeconds,
      speedKey: String(items.speedKey || DEFAULTS.speedKey).toLowerCase(),
      seekKey: String(items.seekKey || DEFAULTS.seekKey).toLowerCase(),
      mouseGesture: items.mouseGesture !== false
    });
  });
}

function setupKeyCapture(input) {
  input.addEventListener('keydown', (e) => {
    e.preventDefault();
    if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Tab', 'Escape'].includes(e.key)) {
      return;
    }
    const k = e.key;
    input.value = formatKey(k);
    input.dataset.key = String(k).toLowerCase();
    input.blur();
  });
  input.addEventListener('beforeinput', (e) => e.preventDefault());
}

function showStatus(msg, isError) {
  els.status.textContent = msg;
  els.status.style.color = isError ? '#ef4444' : '#2563eb';
  clearTimeout(showStatus._t);
  showStatus._t = setTimeout(() => { els.status.textContent = ''; }, 2200);
}

els.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const speedValue = parseFloat(els.speedValue.value);
  const seekSeconds = parseFloat(els.seekSeconds.value);
  const speedKey = els.speedKey.dataset.key || DEFAULTS.speedKey;
  const seekKey = els.seekKey.dataset.key || DEFAULTS.seekKey;
  const mouseGesture = els.mouseGesture.checked;

  if (isNaN(speedValue) || speedValue < 1 || speedValue > 16) {
    showStatus('加速倍速需在 1 ~ 16 之间', true);
    return;
  }
  if (isNaN(seekSeconds) || seekSeconds < 0.1 || seekSeconds > 3600) {
    showStatus('快进/快退秒数需在 0.1 ~ 3600 之间', true);
    return;
  }

  chrome.storage.sync.set({ speedValue, seekSeconds, speedKey, seekKey, mouseGesture }, () => {
    if (chrome.runtime.lastError) {
      showStatus('保存失败：' + chrome.runtime.lastError.message, true);
      return;
    }
    showStatus('已保存 ✓');
  });
});

els.resetBtn.addEventListener('click', () => {
  fillForm(DEFAULTS);
  chrome.storage.sync.set(DEFAULTS, () => showStatus('已恢复默认'));
});

setupKeyCapture(els.speedKey);
setupKeyCapture(els.seekKey);
load();