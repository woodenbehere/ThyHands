/* Recent nights */
function drawPast() {
  const set = new Set([
    ...prayedKeys(),
    ...Object.keys(state.examen).filter(exHas),
    ...Object.keys(state.resolutions).filter(resolGet),
  ]);
  const ks = [...set].sort().reverse().slice(0, 7);
  $('pastList').innerHTML = ks.length
    ? ks
        .map(k => {
          const th = thanksOf(k),
            r = resolGet(k);
          const main = th.length
            ? `Thankful for ${th[0]}${th.length > 1 ? ` and ${th.length - 1} more` : ''}`
            : exHas(k)
              ? 'Looked back on the day'
              : 'Prayed';
          return `<li><span class="rd">${k === todayK() ? 'Tonight' : esc(fmtShort(fromDk(k)))}</span><span class="rt">${esc(main)}${r ? `<small>Next day: ${esc(r)}</small>` : ''}</span>${state.days[k] ? `<span class="rk" title="Prayed that night">${checkSvg()}</span>` : ''}</li>`;
        })
        .join('')
    : `<li style="border:none"><span class="empty-hist">Each night you pray and look back will be listed here.</span></li>`;
}
