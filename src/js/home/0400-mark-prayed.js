/* Marking a night prayed without the app */
/* ---------- mark a night prayed (prayed without the app) ---------- */
let markK = null;
function openMark(k) {
  markK = k;
  const t = todayK();
  $('markTitle').textContent = k === t ? 'Mark tonight prayed' : 'Mark a night prayed';
  $('markMeta').textContent =
    (k === t ? `For tonight, ${fmtLong(fromDk(t))}.` : `For the night of ${fmtLong(fromDk(k))}.`) +
    ' Use this when you prayed without the app.';
  show('markOverlay');
}
$('markCancel').onclick = () => hide('markOverlay');
$('markGo').onclick = () => {
  const k = markK,
    t = todayK();
  hide('markOverlay');
  addDay(k, { src: 'mark' });
  toast(k === t ? 'Tonight is marked prayed. Sleep in peace.' : `Marked prayed for ${fmtShort(fromDk(k))}`);
};
