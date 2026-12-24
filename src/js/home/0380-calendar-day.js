/* One day of the calendar */
let calDayK = null;
function openCalDay(k) {
  calDayK = k;
  drawCalDay();
  show('calDayOverlay');
}
function drawCalDay() {
  const k = calDayK,
    p = state.days[k],
    t = todayK();
  $('calDayTitle').textContent = k === t ? `Tonight, ${fmtShort(fromDk(k))}` : fmtLong(fromDk(k));
  $('calDayMeta').textContent =
    (p
      ? `${p.src === 'app' ? 'Prayed here' : 'Marked prayed'}${p.set ? '' : ` at ${fmtTime(p.at)}`}`
      : k === t
        ? 'Not yet prayed tonight.'
        : 'Not marked as prayed.') + ` · ${SCRIPTURE[passageIdx(k)].theme}`;
  const sum = exSumHtml(k, true);
  $('calDayEx').hidden = !sum;
  $('calDayExBody').innerHTML = sum;
  $('calDayExBtn').textContent = exHas(k) ? 'Edit the look back' : 'Look back on this day';
  const add = $('calDayAdd');
  add.textContent = p
    ? k === t
      ? 'Unmark tonight'
      : 'Unmark this night'
    : k === t
      ? 'Mark tonight prayed'
      : 'I prayed this night';
  add.classList.toggle('rose', !!p);
}
$('calDayClose').onclick = () => hide('calDayOverlay');
$('calDayExBtn').onclick = () => {
  hide('calDayOverlay');
  openEx({ k: calDayK, back: 'calDayOverlay' });
};
$('calDayPray').onclick = () => {
  hide('calDayOverlay');
  openPrayers(calDayK);
};
$('calDayAdd').onclick = () => {
  const k = calDayK;
  hide('calDayOverlay');
  if (state.days[k])
    confirmBox(
      k === todayK() ? 'Unmark tonight?' : 'Unmark this night?',
      `${fmtLong(fromDk(k))} will show as not prayed, and that night’s prayers go back to the start: no gold.`,
      'Unmark',
      () => {
        unmarkDay(k);
        toast('Night unmarked');
        drawCalDay();
        show('calDayOverlay');
      },
      () => show('calDayOverlay')
    );
  else openMark(k);
};
