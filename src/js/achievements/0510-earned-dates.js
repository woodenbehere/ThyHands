/* When each achievement was earned */
const STICKY = ['morningEvening']; // earned from On My Knees: kept even if that app's history is cleared
function earnedDates() {
  const D = state.days,
    keys = prayedKeys(),
    e = {},
    at = k => D[k].at;
  const firstAt = list => (list.every(k => D[k]) ? list.map(at).sort().pop() : null);
  const earliest = (id, v) => {
    if (v && (!e[id] || v < e[id])) e[id] = v;
  };
  if (keys.length) e.first = at(keys[0]);
  let run = 0,
    prev = null;
  for (const k of keys) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    prev = k;
    for (const n of [3, 7, 14, 30, 40, 100, 365]) if (run === n && !e['streak' + n]) e['streak' + n] = at(k);
  }
  for (const n of [10, 50, 100, 365]) if (keys.length >= n) e['total' + n] = at(keys[n - 1]);
  const months = {},
    om = omk();
  for (const k of keys) {
    const d = fromDk(k);
    if (d.getDay() === 0) earliest('week', firstAt([0, 1, 2, 3, 4, 5, 6].map(i => addDays(k, i))));
    (months[k.slice(0, 7)] = months[k.slice(0, 7)] || []).push(k);
    if (k.slice(5) === '11-02') earliest('allSouls', at(k));
    if (k.slice(5) === '12-24') earliest('silentNight', at(k));
    if (om && om.days[k]) earliest('morningEvening', at(k));
  }
  for (const m in months) {
    const [y, mo] = m.split('-').map(Number);
    if (months[m].length === new Date(y, mo, 0).getDate()) earliest('month', months[m].map(at).sort().pop());
  }
  const suns = keys.filter(k => fromDk(k).getDay() === 0);
  let sr = 0,
    sp = null;
  for (const k of suns) {
    sr = sp && addDays(sp, 7) === k ? sr + 1 : 1;
    sp = k;
    if (sr === 4 && !e.sundays) e.sundays = at(k);
  }
  const dr = keys
      .filter(k => D[k].src === 'app' && D[k].bible === 'dr')
      .map(at)
      .sort()[0],
    web = keys
      .filter(k => D[k].src === 'app' && D[k].bible === 'web')
      .map(at)
      .sort()[0];
  if (dr && web) e.bible = dr > web ? dr : web;
  // gifts thanked for, counted in order of the days they belong to
  let tc = 0;
  for (const k of Object.keys(state.examen).sort()) {
    const n = thanksOf(k).length,
      u = state.examen[k].updatedAt;
    if (!n) continue;
    if (tc === 0) e.thanks1 = u;
    if (tc < 100 && tc + n >= 100) e.thanks100 = u;
    tc += n;
  }
  const ex = Object.keys(state.examen)
    .sort()
    .filter(exHas)
    .map(k => state.examen[k].updatedAt);
  if (ex.length) e.examen1 = ex[0];
  if (ex.length >= 30) e.examen30 = ex[29];
  const kp = Object.values(state.kept)
    .filter(x => x && x.v === 'yes')
    .map(x => x.at)
    .sort();
  if (kp.length) e.kept1 = kp[0];
  if (kp.length >= 30) e.kept30 = kp[29];
  return e;
}
