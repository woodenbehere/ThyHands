/* The look back (examen): reading and writing it */
/* ---------- look back (examen) ---------- */
const exGet = k => {
  const e = state.examen[k];
  return e
    ? { thanks: (e.thanks || []).slice(0, 3), saw: e.saw || '', fell: e.fell || '', updatedAt: e.updatedAt }
    : { thanks: [], saw: '', fell: '' };
};
const thanksOf = k =>
  exGet(k)
    .thanks.map(s => (s || '').trim())
    .filter(Boolean);
const exHas = k => {
  const e = exGet(k);
  return thanksOf(k).length > 0 || !!e.saw.trim() || !!e.fell.trim();
};
function setEx(k, part, val) {
  const e = state.examen[k] || { thanks: ['', '', ''], saw: '', fell: '' };
  if (part === 'thanks') {
    e.thanks = e.thanks || ['', '', ''];
    e.thanks[val.i] = val.v;
  } else e[part] = val;
  e.updatedAt = new Date().toISOString();
  state.examen[k] = e;
  if (!exHas(k)) delete state.examen[k];
  save();
}
