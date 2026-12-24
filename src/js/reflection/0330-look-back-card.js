/* The look back card */
function exSumHtml(k, withResol) {
  const e = exGet(k),
    th = thanksOf(k),
    parts = [];
  if (th.length) parts.push(`<h4>I thank You for</h4><ul>${th.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`);
  if (e.saw.trim()) parts.push(`<h4>Where I saw God</h4><p>${esc(e.saw.trim())}</p>`);
  if (e.fell.trim()) parts.push(`<h4>Where I fell short</h4><p>${esc(e.fell.trim())}</p>`);
  if (withResol) {
    const r = resolGet(k);
    if (r) parts.push(`<h4>Tomorrow I will</h4><p>${esc(r)}</p>`);
    const y = resolGet(addDays(k, -1)),
      v = keptGet(k);
    if (y)
      parts.push(
        `<h4>The night before I resolved</h4><p>${esc(y)}${v ? ` <span class="chip${v === 'yes' ? ' done' : ''}" style="font-style:normal">${v === 'yes' ? 'Kept' : 'Not kept'}</span>` : ''}</p>`
      );
  }
  return parts.join('');
}
function drawExam() {
  const t = todayK(),
    c = $('examCard'),
    has = exHas(t),
    mr = omkResol(t);
  c.innerHTML = `<div class="intent-row"><h2>Look Back on Today</h2>${has ? `<button class="link-btn" id="exEditBtn">Edit</button>` : ''}</div>
    ${mr ? `<div class="last-resol"><span class="label">This morning you resolved</span><p>${esc(mr)}</p></div>` : ''}
    ${has ? `<div class="ex-sum">${exSumHtml(t, false)}</div>` : `<p class="ex-empty">What are you thankful for today? Where did you see God, and where did you fall short?</p><div><button class="btn gold" id="exStartBtn" style="width:100%">Look back on today</button></div>`}`;
  if ($('exEditBtn')) $('exEditBtn').onclick = () => openEx({ k: t });
  if ($('exStartBtn')) $('exStartBtn').onclick = () => openEx({ k: t });
}
