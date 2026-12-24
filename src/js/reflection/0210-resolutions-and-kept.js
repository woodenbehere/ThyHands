/* Tomorrow I will…, and whether last night's was kept */
const resolGet = k => (state.resolutions[k] && state.resolutions[k].text ? state.resolutions[k].text : '');
function setResol(k, text) {
  text = (text || '').trim();
  if (text)
    state.resolutions[k] = { text, at: (state.resolutions[k] && state.resolutions[k].at) || new Date().toISOString() };
  else delete state.resolutions[k];
  save();
  render();
  evalBadges(true);
  if (!$('prayOverlay').hidden) redrawKeepingPlace();
}
const keptGet = k => (state.kept[k] && state.kept[k].v) || '';
function setKept(k, v) {
  if (!v || keptGet(k) === v) delete state.kept[k];
  else state.kept[k] = { v, at: new Date().toISOString() };
  save();
  render();
  evalBadges(true);
  if (!$('prayOverlay').hidden) redrawKeepingPlace();
}
const keptHtml = k => {
  const y = resolGet(addDays(k, -1));
  if (!y) return '';
  const v = keptGet(k);
  return `<div class="last-resol"><span class="label">${k === todayK() ? 'Last night' : 'The night before'} you resolved</span><p>${esc(y)}</p>
    <div class="kept-row" data-kk="${k}"><button type="button" data-kv="yes" aria-pressed="${v === 'yes'}">I kept it</button><button type="button" class="no" data-kv="no" aria-pressed="${v === 'no'}">Not today</button></div></div>`;
};
document.addEventListener('click', e => {
  const b = e.target.closest('.kept-row [data-kv]');
  if (!b) return;
  const k = b.closest('.kept-row').dataset.kk;
  const was = keptGet(k);
  setKept(k, b.dataset.kv);
  if (keptGet(k) === 'yes' && was !== 'yes') toast('Thanks be to God.');
  else if (keptGet(k) === 'no' && was !== 'no') toast('Tomorrow is a new day. Begin again.');
});
