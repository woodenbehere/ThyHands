/* The calendar */
let calMonth = null;
function drawCal() {
  const tk = fromDk(todayK());
  if (!calMonth) calMonth = { y: tk.getFullYear(), m: tk.getMonth() };
  const { y, m } = calMonth,
    days = new Date(y, m + 1, 0).getDate(),
    lead = new Date(y, m, 1).getDay(),
    t = todayK(),
    keys = prayedKeys();
  const first = keys[0] ? fromDk(keys[0]) : tk,
    minM = Math.min(first.getFullYear() * 12 + first.getMonth(), tk.getFullYear() * 12 + tk.getMonth() - 12);
  const idx = y * 12 + m,
    maxM = tk.getFullYear() * 12 + tk.getMonth();
  const title = new Date(y, m, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  let cells = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
    .map(w => `<div class="cal-wd" aria-hidden="true">${w}</div>`)
    .join('');
  for (let i = 0; i < lead; i++) cells += `<div></div>`;
  let prayed = 0;
  for (let d = 1; d <= days; d++) {
    const k = `${y}-${pad(m + 1)}-${pad(d)}`,
      p = state.days[k],
      fut = k > t,
      ex = exHas(k);
    if (p) prayed++;
    const cls = ['cal-d', p ? 'p1' : '', k === t ? 'today' : '', fut ? 'future' : ''].join(' ');
    const lbl =
      fromDk(k).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) +
      (p ? ', prayed' : ', not prayed') +
      (ex ? ', has a look back' : '');
    cells += `<button class="${cls}" data-k="${k}" ${fut ? 'disabled' : ''} aria-label="${esc(lbl)}">${d}${ex ? starSvg('st') : ''}</button>`;
  }
  $('calCard').innerHTML =
    `<div class="cal-head"><button class="cal-nav" id="calPrev" aria-label="Previous month" ${idx <= minM ? 'disabled' : ''}>‹</button><h2>${esc(title)}</h2><button class="cal-nav" id="calNext" aria-label="Next month" ${idx >= maxM ? 'disabled' : ''}>›</button></div>
    <div class="cal-grid">${cells}</div>
    <div class="cal-legend"><span><i style="background:var(--deep)"></i>Prayed</span><span><i style="box-shadow:0 0 0 2px var(--dawn)"></i>Tonight</span><span><svg width="12" height="12" viewBox="-8 -8 16 16" aria-hidden="true" style="vertical-align:-1px;margin-right:4px"><polygon class="refl-star" points="${STAR_PTS}"/></svg>Looked back</span><span style="margin-left:auto">${prayed} ${prayed === 1 ? 'night' : 'nights'} prayed</span></div>`;
  $('calPrev').onclick = () => {
    const i = idx - 1;
    calMonth = { y: Math.floor(i / 12), m: i % 12 };
    drawCal();
  };
  $('calNext').onclick = () => {
    const i = idx + 1;
    calMonth = { y: Math.floor(i / 12), m: i % 12 };
    drawCal();
  };
}
$('calCard').addEventListener('click', e => {
  const b = e.target.closest('.cal-d');
  if (b && !b.disabled) openCalDay(b.dataset.k);
});
