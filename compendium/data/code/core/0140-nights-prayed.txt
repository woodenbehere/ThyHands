/* Nights prayed: streaks, counting and unmarking */
const prayedKeys = () => Object.keys(state.days).sort();
function streaks() {
  const days = prayedKeys(),
    t = todayK();
  let longest = 0,
    run = 0,
    prev = null;
  for (const k of days) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = k;
  }
  let k = state.days[t] ? t : state.days[addDays(t, -1)] ? addDays(t, -1) : null,
    cur = 0;
  while (k && state.days[k]) {
    cur++;
    k = addDays(k, -1);
  }
  return { cur, longest };
}
function addDay(k, o) {
  const t = todayK();
  let at,
    set = false;
  if (k === t) at = new Date().toISOString();
  else {
    const d = fromDk(k);
    d.setHours(21, 0, 0, 0);
    at = d.toISOString();
    set = true;
  }
  state.days[k] = { at, src: o.src || 'mark', bible: o.bible || '', set };
  save();
  render();
  evalBadges(true);
}
function unmarkDay(k) {
  delete state.days[k];
  clearSecGold(k);
  save();
  render();
  evalBadges(false);
  if (!$('prayOverlay').hidden) redrawKeepingPlace();
}
