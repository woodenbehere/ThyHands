/* Gentle notes */
function drawDailyNote() {
  const el = $('dailyNote'),
    t = todayK();
  el.hidden = true;
  if (state.days[t]) return;
  const before = prayedKeys().filter(k => k < t),
    st = streaks();
  if (!before.length) return;
  const last = before[before.length - 1],
    gap = daysBetween(last, t);
  if (gap === 1 && st.cur >= 2) {
    el.textContent = `You’ve prayed ${st.cur} nights in a row. Whenever you’re ready, make the Sign of the Cross and begin.`;
    el.hidden = false;
  } else if (gap >= 2) {
    el.textContent = `Your last night prayer was ${fmtLong(fromDk(last))}. Missed nights happen to everyone, and God is glad whenever you return. Begin again tonight.`;
    el.hidden = false;
  }
}
