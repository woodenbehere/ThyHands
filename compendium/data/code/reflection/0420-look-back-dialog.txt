/* The look back dialog */
const exFields = (k, pre) => {
  const e = exGet(k),
    th = [0, 1, 2].map(i => e.thanks[i] || '');
  return `<span class="ex-q">I thank You, Lord, for…</span><div class="thanks-in">${th.map((v, i) => `<label><span>✦</span><input class="line-in" type="text" data-ex="thanks" data-i="${i}" data-ek="${k}" id="${pre}th${i}" value="${esc(v)}" placeholder="${['A gift from today', 'Another', 'One more'][i]}" aria-label="Thankful for, ${i + 1}" enterkeyhint="next" maxlength="200"></label>`).join('')}</div>
  <label class="ex-q" for="${pre}saw">Where did I see God today?</label><textarea id="${pre}saw" data-ex="saw" data-ek="${k}" placeholder="A moment of grace, kindness or peace…">${esc(e.saw)}</textarea>
  <label class="ex-q" for="${pre}fell">Where did I fall short?</label><textarea id="${pre}fell" data-ex="fell" data-ek="${k}" placeholder="Something to bring to God, and maybe to Confession…">${esc(e.fell)}</textarea>`;
};
let exCtx = null,
  exDelArmed = false;
function openEx(c) {
  exCtx = c;
  const k = c.k;
  $('exTitle').textContent = k === todayK() ? 'Look back on today' : `Look back on ${fmtShort(fromDk(k))}`;
  const mr = omkResol(k),
    e = exGet(k);
  $('exMeta').textContent = [
    mr ? `This morning you resolved: ${mr}` : '',
    exHas(k) && e.updatedAt ? `Last saved ${fmtShort(e.updatedAt)}` : '',
  ]
    .filter(Boolean)
    .join(' · ');
  $('exForm').innerHTML = exFields(k, 'd');
  exDelArmed = false;
  $('exDelete').textContent = 'Delete this look back';
  $('exDelete').hidden = !exHas(k);
  show('exOverlay');
}
function exBack() {
  const b = exCtx && exCtx.back;
  if (b === 'calDayOverlay') {
    drawCalDay();
    show(b);
  }
}
$('exCancel').onclick = () => {
  hide('exOverlay');
  exBack();
};
$('exSave').onclick = () => {
  const k = exCtx.k,
    had = exHas(k);
  [0, 1, 2].forEach(i => setEx(k, 'thanks', { i, v: $('dth' + i).value.trim() }));
  setEx(k, 'saw', $('dsaw').value.trim());
  setEx(k, 'fell', $('dfell').value.trim());
  render();
  hide('exOverlay');
  toast(exHas(k) ? 'Saved. Thanks be to God.' : had ? 'Look back removed' : 'Nothing written yet');
  evalBadges(true);
  exBack();
  if (!$('prayOverlay').hidden) redrawKeepingPlace();
};
$('exDelete').onclick = () => {
  if (!exDelArmed) {
    exDelArmed = true;
    $('exDelete').textContent = 'Tap again to delete this look back';
    return;
  }
  delete state.examen[exCtx.k];
  save();
  render();
  hide('exOverlay');
  toast('Look back deleted');
  evalBadges(false);
  exBack();
};
