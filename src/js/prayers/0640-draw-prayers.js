/* Drawing the prayers sheet */
function drawPrayers() {
  const k = prayCtx.k,
    t = todayK(),
    cs = secOf(Math.min(stepCount(k), PR_N - 1));
  $('prayTitle').textContent = 'Night Prayers';
  applyBible();
  let h = `<div class="day-info"><b>${k === t ? 'Tonight' : esc(fmtLong(fromDk(k)))}</b>${k === t ? esc(fmtLong(fromDk(k))) : 'Praying for a past night'}</div>`;
  h += PR_SECS.map(
    (s, j) =>
      `<details class="pr-sec" data-s="${j}"${j === cs ? ' open' : ''}><summary><span class="n">${j + 1}</span><span class="st-t">${esc(s.title)}<span class="sum-sub">${esc(s.sub)}</span></span></summary><div class="sec-body"><div class="pr-row" role="group" aria-label="${esc(s.title)}"></div><div class="next-prayer" aria-live="polite" hidden></div></div></details>`
  ).join('');
  h += `<div id="doneSlot" style="margin-top:14px">${doneBox()}</div>`;
  $('prayBody').innerHTML = h;
  drawSteps();
  bindDone();
}
const secEl = j => $('prayBody').querySelector(`.pr-sec[data-s="${j}"]`);
// c = how many prayers are said (0..16); the box shows the one you're on, in its own section
function drawSteps(pop) {
  const k = prayCtx.k,
    c = stepCount(k),
    all = c >= PR_N,
    cs = all ? PR_SECS.length - 1 : secOf(c);
  PR_SECS.forEach((s, j) => {
    const d = secEl(j);
    if (!d) return;
    d.classList.toggle('sec-done', all || c >= s.to);
    d.querySelector('.pr-row').innerHTML = PR_STEPS.slice(s.from, s.to)
      .map((st, n) => {
        const i = s.from + n;
        return `<button type="button" class="pr-ic${all ? ' on gold' : i < c ? ' on' : i === c ? ' cur' : ''}${pop === i ? ' pop' : ''}" data-i="${i}" aria-label="${esc(st.title)}${i < c ? ', said' : ''}" title="${esc(st.title)}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${PR_ICONS[st.icon]}</svg></button>`;
      })
      .join('');
    const b = d.querySelector('.next-prayer');
    if (j !== cs) {
      b.hidden = true;
      b.innerHTML = '';
      b.removeAttribute('id');
    }
  });
  const box = secEl(cs).querySelector('.next-prayer');
  box.hidden = false;
  box.id = 'nextPrayer';
  box.classList.toggle('all-done', all);
  if (all) {
    box.innerHTML = `<span class="np-label">All prayers said <span class="np-hint">Swipe → to go back</span></span><div class="prayer"><p class="ln">Every part of tonight’s prayers is prayed. ${state.days[k] ? 'Sleep in peace.' : 'Tap “Amen” below to count this night.'}</p></div><div class="np-nav"><button type="button" data-step="-1">‹ Back</button></div>`;
    return;
  }
  const st = PR_STEPS[c],
    b = stepBody(c),
    s = PR_SECS[cs];
  box.innerHTML = `<span class="np-label">${esc(st.title)} <span class="np-of">· ${c - s.from + 1} of ${s.to - s.from}</span><span class="np-hint">${c === 0 ? 'Swipe ←' : 'Swipe ← →'}</span></span>${b.sub ? `<p class="np-sub">${esc(b.sub)}</p>` : ''}<div class="prayer">${b.body}</div><div class="np-nav"><button type="button" data-step="-1"${c === 0 ? ' disabled' : ''}>‹ Back</button><button type="button" class="np-amen" data-step="1">${c === PR_N - 1 ? 'Amen ✓' : 'Amen ›'}</button></div>`;
  if ($('sheetResolChange'))
    $('sheetResolChange').onclick = () => {
      delete state.resolutions[k];
      save();
      render();
      evalBadges(false);
      redrawKeepingPlace();
    };
}
