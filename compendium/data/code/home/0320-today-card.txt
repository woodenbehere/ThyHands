/* Tonight's card */
function drawToday() {
  const t = todayK(),
    day = state.days[t],
    c = $('todayCard'),
    sc = scripture(t);
  const status = day
    ? `<div class="today-status done">${checkSvg()}<span>${day.src === 'app' ? 'Prayed tonight' : 'Marked prayed tonight'} at ${fmtTime(day.at)}</span></div>`
    : `<div class="today-status"><span style="color:var(--muted)">Not yet prayed tonight</span></div>`;
  c.innerHTML = `<span class="label">Tonight · ${esc(fmtLong(fromDk(t)))}</span>
    <p class="today-set">${esc(sc.theme)}</p><p class="today-why">Tonight’s Scripture: ${esc(sc.ref)}</p>
    <div class="night-box">${nightSvg(!!day)}</div><p class="night-cap">${day ? 'Into Thy hands, Lord. Sleep in peace.' : 'Make the Sign of the Cross, and look back on your day with God.'}</p>
    ${status}<div class="actions"><button class="btn primary" id="prayBtn">Pray tonight’s prayers</button>${day ? `<button class="btn" id="unmarkBtn">Unmark tonight</button>` : `<button class="btn gold" id="markBtn">Mark tonight prayed</button>`}</div>
    <div class="link-row"><button class="link-btn" id="todayExBtn">${exHas(t) ? 'See how I looked back' : 'Look back on today'}</button><button class="link-btn" id="todayDayBtn">See tonight</button></div>`;
  $('prayBtn').onclick = () => openPrayers(t);
  if ($('markBtn')) $('markBtn').onclick = () => openMark(t);
  if ($('unmarkBtn'))
    $('unmarkBtn').onclick = () =>
      confirmBox(
        'Unmark tonight?',
        'Tonight will show as not prayed, and tonight’s prayers go back to the start: no gold. What you wrote stays.',
        'Unmark',
        () => {
          unmarkDay(t);
          toast('Tonight unmarked');
        }
      );
  $('todayExBtn').onclick = () => openEx({ k: t });
  $('todayDayBtn').onclick = () => openCalDay(t);
}
