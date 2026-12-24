/* Writing in the sheet */
// what you write in the sheet saves as you type; the rest of the page catches up when you leave the box
let hintT;
$('prayBody').addEventListener('input', e => {
  const el = e.target.closest('[data-ex]');
  if (!el) return;
  const k = el.dataset.ek;
  if (el.dataset.ex === 'thanks') setEx(k, 'thanks', { i: +el.dataset.i, v: el.value });
  else setEx(k, el.dataset.ex, el.value);
  const hint = $('prayBody').querySelector(`[data-hint="${el.dataset.ex === 'thanks' ? 'thanks' : 'review'}"]`);
  if (hint) {
    hint.textContent = 'Saved';
    clearTimeout(hintT);
    hintT = setTimeout(() => {
      hint.textContent = '';
    }, 1500);
  }
});
$('prayBody').addEventListener('change', e => {
  if (!e.target.closest('[data-ex]')) return;
  render();
  evalBadges(true);
});
