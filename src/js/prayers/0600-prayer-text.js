/* The prayers sheet: turning prayer lines into the page */
/* =====================================================================
   Prayers sheet
   ===================================================================== */
let prayCtx = { k: todayK() };
function applyBible() {
  $('bibleBtn')
    .querySelectorAll('button')
    .forEach(x => x.setAttribute('aria-pressed', x.dataset.b === bible));
}
const lines = arr =>
  arr
    .map(([who, t]) =>
      who === 'rub'
        ? `<p class="rub">${esc(t)}</p>`
        : who === 'v'
          ? `<p class="vr"><b>℣</b>${esc(t)}</p>`
          : who === 'r'
            ? `<p class="vr" style="margin-bottom:.8em"><b>℟</b>${esc(t)}</p>`
            : `<p class="ln">${esc(t)}</p>`
    )
    .join('');
