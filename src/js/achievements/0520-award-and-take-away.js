/* Awarding achievements, and taking them away */
function evalBadges(announce) {
  const e = earnedDates(),
    fresh = [];
  for (const b of BADGES) {
    if (e[b.id] && !state.badges[b.id]) {
      state.badges[b.id] = e[b.id];
      fresh.push(b);
    } else if (e[b.id] && state.badges[b.id] !== e[b.id] && !STICKY.includes(b.id)) state.badges[b.id] = e[b.id];
    else if (!e[b.id] && state.badges[b.id] && !(STICKY.includes(b.id) && prayedKeys().length))
      delete state.badges[b.id];
  }
  save();
  drawBadges();
  if (announce && fresh.length) showBadges(fresh, true);
}
