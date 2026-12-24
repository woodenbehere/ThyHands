/* The achievements card and the unlocked card */
function drawBadges() {
  const got = BADGES.filter(b => state.badges[b.id]).length;
  $('badgeCount').textContent = `${got} of ${BADGES.length} earned`;
  $('badges').innerHTML = BADGES.map(b => {
    const d = state.badges[b.id];
    return `<button class="badge${d ? '' : ' locked'}" data-b="${b.id}" aria-label="${esc(b.name)}: ${d ? `earned ${fmtDate(d)}` : `locked. ${esc(b.hint)}`}">${medalSvg(b, !!d)}<span class="b-name">${esc(b.name)}</span><span class="b-sub">${d ? `Earned ${fmtShort(d)}${new Date(d).getFullYear() !== new Date().getFullYear() ? ', ' + new Date(d).getFullYear() : ''}` : esc(b.hint)}</span></button>`;
  }).join('');
}
$('badges').addEventListener('click', e => {
  const el = e.target.closest('[data-b]');
  if (!el) return;
  const b = BADGES.find(x => x.id === el.dataset.b);
  showBadges([b], false);
});
let badgeQueue = [];
function showBadges(list, fresh) {
  badgeQueue = list.map(b => ({ b, fresh }));
  nextBadge();
}
function nextBadge() {
  const it = badgeQueue.shift();
  if (!it) {
    hide('badgeOverlay');
    return;
  }
  const { b, fresh } = it,
    d = state.badges[b.id];
  $('badgeEyebrow').textContent = fresh ? 'Achievement unlocked' : d ? 'Achievement' : 'Not yet earned';
  $('badgeBig').innerHTML = medalSvg(b, !!d);
  $('badgeTitle').textContent = b.name;
  $('badgeText').textContent = d ? `${b.hint}. Earned ${fmtDate(d)}.` : `${b.hint}.`;
  $('badgeOk').textContent = fresh ? 'Thanks be to God' : 'Close';
  show('badgeOverlay');
  if (fresh) celebrate();
}
$('badgeOk').onclick = () => nextBadge();
