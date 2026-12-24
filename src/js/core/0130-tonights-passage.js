/* Tonight's passage */
/* ---------- tonight's passage: one a night, in turn ---------- */
const passageIdx = k => {
  const n = SCRIPTURE.length;
  return ((daysBetween('2026-01-01', k) % n) + n) % n;
};
let bible = 'dr';
try {
  bible = localStorage.getItem(LS_KEY + '-bible') === 'web' ? 'web' : 'dr';
} catch (e) {}
function scripture(k) {
  const p = SCRIPTURE[passageIdx(k)],
    s = p[bible];
  return { theme: p.theme, ref: s.ref, text: s.text, bible: bible === 'web' ? 'World English Bible' : 'Douay-Rheims' };
}
