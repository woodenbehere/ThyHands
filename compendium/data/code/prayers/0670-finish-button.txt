/* The finish button */
// the finish button at the very bottom: the night counts only when it is pressed
function doneBox() {
  const k = prayCtx.k,
    t = todayK(),
    d = state.days[k];
  if (d) {
    const st = streaks();
    return `<div class="done-box" id="doneBox"><p>${k === t ? 'Tonight’s prayers are complete' : 'This night’s prayers are counted'}</p><span class="meta">${k === t && st.cur > 1 ? `${st.cur} nights in a row. ` : ''}Sleep in peace.</span><button class="link-btn" id="unmarkDoneBtn" style="color:var(--dawn);padding:0;min-height:36px">Unmark this night</button></div>`;
  }
  if (k > t)
    return `<div class="done-box" id="doneBox"><p>Not yet</p><span class="meta">This night hasn’t come yet.</span></div>`;
  return `<div class="done-box" id="doneBox"><p>${k === t ? 'Finish tonight’s prayers' : 'Finish this night’s prayers'}</p><span class="meta">When you have prayed every part, tap below to count this night.</span><button class="btn primary" id="finishBtn">Amen. Prayers finished</button></div>`;
}
function bindDone() {
  const f = $('finishBtn');
  if (f)
    f.onclick = () => {
      const k = prayCtx.k;
      const a = document.activeElement;
      if (a && a.dataset && a.dataset.ex) a.blur();
      addDay(k, { src: 'app', bible });
      stepState(k, PR_N);
      drawSteps();
      $('doneSlot').innerHTML = doneBox();
      bindDone();
      toast('Prayers finished. Sleep in peace.');
    };
  const u = $('unmarkDoneBtn');
  if (u)
    u.onclick = () => {
      const k = prayCtx.k;
      confirmBox(
        k === todayK() ? 'Unmark tonight?' : 'Unmark this night?',
        'This night will show as not prayed, and its prayers go back to the start: no gold. What you wrote stays.',
        'Unmark',
        () => {
          unmarkDay(k);
          toast('Night unmarked');
        }
      );
    };
}
