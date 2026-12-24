/* Your Nights: the six numbers */
function drawStats() {
  const keys = prayedKeys(),
    st = streaks(),
    t = todayK(),
    mo = t.slice(0, 7);
  const box = (n, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${n}</b><span>${l}</span></div>`;
  const thanks = Object.keys(state.examen).reduce((a, k) => a + thanksOf(k).length, 0);
  const kept = Object.values(state.kept).filter(x => x && x.v === 'yes').length;
  $('stats').innerHTML =
    box(num(keys.length), keys.length === 1 ? 'Night prayed' : 'Nights prayed', true) +
    box(num(st.cur), st.cur === 1 ? 'Night in a row' : 'Nights in a row') +
    box(num(st.longest), 'Longest streak') +
    box(num(keys.filter(k => k.startsWith(mo)).length), 'This month') +
    box(num(thanks), thanks === 1 ? 'Gift thanked for' : 'Gifts thanked for') +
    box(num(kept), kept === 1 ? 'Resolution kept' : 'Resolutions kept');
}
