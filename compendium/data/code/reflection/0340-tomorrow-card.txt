/* The “Tomorrow I will…” card */
let editing = false;
const chipsHtml = k => {
  const cur = resolGet(k);
  return `<div class="pick-chips" data-rk="${k}">${RESOLUTIONS.map(r => `<button type="button" data-r="${esc(r)}" class="${r === cur ? 'sel' : ''}">${esc(r)}</button>`).join('')}</div>`;
};
function drawResol() {
  const c = $('resolCard'),
    t = todayK(),
    cur = resolGet(t),
    kept = keptHtml(t);
  if (editing) {
    c.innerHTML = `<label class="label" for="editResol">Tomorrow I will…</label><textarea id="editResol" style="min-height:80px" placeholder="One thing to do better tomorrow…">${esc(cur)}</textarea>
      <div class="intent-row"><span class="meta">Shown in tonight’s prayers</span><span><button class="link-btn" id="editCancel">Cancel</button> <button class="link-btn" id="editSave">Save</button></span></div>`;
    $('editResol').focus();
    $('editCancel').onclick = () => {
      editing = false;
      drawResol();
    };
    $('editSave').onclick = () => {
      const v = $('editResol').value.trim();
      editing = false;
      setResol(t, v);
      toast(v ? 'Resolution saved' : 'Resolution cleared');
    };
    return;
  }
  c.innerHTML = `${kept}<span class="label">Tomorrow I will…</span>
    <p class="resol-text${cur ? '' : ' empty'}">${cur ? esc(cur) : 'Choose one thing to do better tomorrow.'}</p>
    ${cur ? '' : chipsHtml(t)}
    <div class="intent-row"><span></span><span>${cur ? `<button class="link-btn" id="resolChange">Choose another</button> ` : ''}<button class="link-btn" id="resolOwn">${cur ? 'Edit' : 'Write my own'}</button></span></div>`;
  if ($('resolChange'))
    $('resolChange').onclick = () => {
      delete state.resolutions[t];
      save();
      render();
      evalBadges(false);
    };
  $('resolOwn').onclick = () => {
    editing = true;
    drawResol();
  };
}
document.addEventListener('click', e => {
  const b = e.target.closest('.pick-chips [data-r]');
  if (!b) return;
  const k = b.closest('.pick-chips').dataset.rk;
  setResol(k, b.dataset.r);
  toast('Resolution set. God give you grace for it.');
});
