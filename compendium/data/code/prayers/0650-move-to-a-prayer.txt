/* Moving to a prayer */
function setStep(n) {
  const k = prayCtx.k,
    old = stepCount(k);
  n = Math.max(0, Math.min(PR_N, n));
  if (n === old) return;
  const a = document.activeElement;
  if (a && a.closest && a.closest('#nextPrayer')) a.blur(); // what you wrote is already saved; leaving the box updates the page
  stepState(k, n);
  const os = secOf(Math.min(old, PR_N - 1)),
    ns = secOf(Math.min(n, PR_N - 1));
  if (ns !== os) {
    const a = secEl(os),
      b = secEl(ns);
    if (a) a.open = false;
    if (b) b.open = true;
  }
  drawSteps(n > old ? n - 1 : undefined);
  const sh = $('prayOverlay').querySelector('.sheet'),
    row = secEl(ns),
    r = row.getBoundingClientRect(),
    sr = sh.getBoundingClientRect(),
    head = sh.querySelector('.sheet-head').offsetHeight;
  if (r.top < sr.top + head || r.top > sr.top + sr.height * 0.5)
    sh.scrollTo({ top: Math.max(0, sh.scrollTop + r.top - sr.top - head - 4), behavior: 'smooth' }); // keep the icons and the prayer at the top
  if (n === PR_N && !state.days[k]) {
    const f = $('finishBtn');
    if (f) setTimeout(() => f.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 300);
  }
}
