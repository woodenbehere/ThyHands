/* How far you are tonight */
/* How far you are in each night's prayers (kept for today only). A counted night shows all gold. */
let secState = { day: '', d: {} };
try {
  secState = JSON.parse(localStorage.getItem(LS_KEY + '-step') || 'null') || secState;
} catch (e) {}
function stepMap() {
  const t = new Date().toDateString();
  if (secState.day !== t) secState = { day: t, d: {} };
  return secState.d;
}
function stepCount(k) {
  const m = stepMap();
  if (state.days[k]) return PR_N;
  return Math.min(PR_N, m[k] || 0);
}
function stepState(k, n) {
  stepMap()[k] = n;
  try {
    localStorage.setItem(LS_KEY + '-step', JSON.stringify(secState));
  } catch (err) {}
}
function clearSecGold(k) {
  const m = stepMap();
  delete m[k];
  try {
    localStorage.setItem(LS_KEY + '-step', JSON.stringify(secState));
  } catch (err) {}
  if (!$('prayOverlay').hidden && prayCtx.k === k) drawSteps();
}
