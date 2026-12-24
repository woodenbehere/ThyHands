/* Setup and the saved data */
const APP_VERSION = '@@VERSION@@';
const REQUIRE_PIN = true;
const LS_KEY = 'intothyhands-data',
  THEME_KEY = 'intothyhands-theme',
  PIN_KEY = 'intothyhands-pin';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function blankState() {
  return { v: 1, days: {}, examen: {}, resolutions: {}, kept: {}, badges: {}, updatedAt: 0 };
}
/** @type {AppState} */
let state = blankState();
try {
  const raw = localStorage.getItem(LS_KEY);
  if (raw) {
    const s = JSON.parse(raw);
    if (s && s.days && typeof s.days === 'object') state = Object.assign(blankState(), s);
  }
} catch (e) {}
