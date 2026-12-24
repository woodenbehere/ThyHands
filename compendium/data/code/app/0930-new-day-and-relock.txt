/* Locking again, and noticing a new night */
// lock again after 2 minutes in the background; redraw when a new day has begun
let hiddenAt = 0,
  shownDay = todayK();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    hiddenAt = Date.now();
    return;
  }
  if (shownDay !== todayK()) {
    shownDay = todayK();
    calMonth = null;
    render();
  }
  if (hiddenAt && Date.now() - hiddenAt > 120000 && $('lockScreen').hidden && pinRec) lock();
});
setInterval(() => {
  if (shownDay !== todayK()) {
    shownDay = todayK();
    calMonth = null;
    render();
  }
}, 60000);
