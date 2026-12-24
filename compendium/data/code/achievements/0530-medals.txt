/* Drawing the medals */
/* medal icons */
const txt = (t, y, fs, x) => `<text class="m-txt" x="${x || 0}" y="${y}" font-size="${fs}">${esc(t)}</text>`;
const starP = (x, y, s, cls) =>
  `<polygon class="${cls || 'm-star'}" transform="translate(${x},${y}) scale(${s})" points="${STAR_PTS}"/>`;
const mFlame = (x, y, s) =>
  `<path class="m-flame" transform="translate(${x},${y}) scale(${s || 1})" d="M0,-9 C3,-5 3,-2 0,-.5 C-3,-2 -3,-5 0,-9Z"/>`;
const mCross = (x, y, s, cls) =>
  `<g transform="translate(${x},${y}) scale(${s})"><rect class="${cls || 'm-ink'}" x="-2.2" y="-13" width="4.4" height="26" rx=".8"/><rect class="${cls || 'm-ink'}" x="-9" y="-7" width="18" height="4.2" rx=".8"/></g>`;
// a crescent: the outer circle less an offset circle, drawn as one path
const mMoon = (x, y, r, cls) => {
  const a = r * 0.78;
  return `<path class="${cls || 'm-moon'}" transform="translate(${x},${y})" d="M${(a * 0.62).toFixed(2)},${(-a * 0.78).toFixed(2)} A${r},${r} 0 1 0 ${(a * 0.62).toFixed(2)},${(a * 0.78).toFixed(2)} A${(r * 0.82).toFixed(2)},${(r * 0.82).toFixed(2)} 0 1 1 ${(a * 0.62).toFixed(2)},${(-a * 0.78).toFixed(2)}Z"/>`;
};
const MEDAL_ICON = {
  moon: b => mMoon(-2, -1, 15) + starP(12, -12, 0.6) + starP(14, 8, 0.45),
  moonN: b => mMoon(-1, -6, 11) + starP(11, -13, 0.45) + txt(b.label, 17, b.label.length > 2 ? 10 : 13),
  flame: b => mFlame(0, -3, 1.9) + txt(b.label, 17, b.label.length > 2 ? 10 : b.label.length > 1 ? 12 : 14),
  week: b =>
    [0, 1, 2, 3, 4, 5, 6]
      .map(i => `<circle class="${i === 0 ? 'm-deep' : 'm-ink'}" cx="${-15 + 5 * i}" cy="12" r="2.2"/>`)
      .join('') + txt('7', 5, 19),
  month: b =>
    `<rect class="m-inks" x="-14" y="-12" width="28" height="26" rx="3"/><path class="m-inks" d="M-14,-5 H14 M-8,-16 v6 M8,-16 v6"/>` +
    txt('31', 10, 13),
  cross: b => mCross(0, -4, 1, 'm-ink') + txt(b.label, 20, 11),
  heart: b =>
    `<path class="m-rose" transform="translate(0,${b.label ? -5 : 0}) scale(${b.label ? 0.9 : 1.15})" d="M0,10 C-14,1 -15,-8 -8,-11 C-4,-12.5 -1,-10 0,-7 C1,-10 4,-12.5 8,-11 C15,-8 14,1 0,10Z"/>` +
    (b.label ? txt(b.label, 19, 11) : ''),
  check: b =>
    `<path class="m-inks" style="stroke-width:3.4" d="M-11,${b.label ? -4 : 0} L-3,${b.label ? 4 : 8} L12,${b.label ? -13 : -9}"/>` +
    (b.label ? txt(b.label, 19, 12) : ''),
  quill: b =>
    `<path class="m-deep" d="M-9,14 C-6,0 2,-12 13,-17 C10,-6 3,4 -7,15Z"/><path class="m-ink" d="M-11,17 l2,-4 2.5,2z"/>` +
    starP(11, 9, 0.6),
  stars: b => starP(0, -7, 1.2) + txt(b.label, 16, 13),
  book: b =>
    `<path class="m-white" d="M0,-6 C-6,-10 -13,-10 -17,-7 V12 C-13,9 -6,9 0,13Z"/><path class="m-white" d="M0,-6 C6,-10 13,-10 17,-7 V12 C13,9 6,9 0,13Z"/>` +
    mCross(-8.5, 2, 0.34, 'm-dawn') +
    mCross(8.5, 2, 0.34, 'm-deep'),
  sunmoon: b =>
    `<circle class="m-sun" cx="-8" cy="-2" r="8"/><path class="m-inks" style="stroke-width:1.6" d="M-8,-14 v-3 M-18,-2 h-3 M-15,-10 l-2,-2 M-15,6 l-2,2"/>` +
    mMoon(9, 1, 9),
  candle: b =>
    `<rect class="m-white" x="-5" y="-4" width="10" height="20" rx="1.5"/><path class="m-inks" style="stroke-width:1.4" d="M0,-4 v-3"/>` +
    mFlame(0, -6, 1.25) +
    `<path class="m-inks" d="M-11,17 H11"/>`,
  bethlehem: b =>
    `<path class="m-star" d="M0,-18 L2.4,-4 L14,0 L2.4,4 L0,18 L-2.4,4 L-14,0 L-2.4,-4Z"/><path class="m-star" transform="rotate(45) scale(.55)" d="M0,-18 L2.4,-4 L14,0 L2.4,4 L0,18 L-2.4,4 L-14,0 L-2.4,-4Z"/>`,
};
function medalSvg(b, on) {
  return `<svg class="medal${on ? '' : ' locked'}" viewBox="-36 -36 72 72" aria-hidden="true"><circle class="m-bg" r="32"/><circle class="m-ring" r="26.5"/>${MEDAL_ICON[b.icon](b)}${on ? '' : `<g transform="translate(22,22)"><circle r="9" style="fill:var(--paper)"/><rect class="m-lock" x="-4.5" y="-1" width="9" height="7" rx="1.2"/><path class="m-lock-s" style="stroke-width:1.6" d="M-2.6,-1 v-2.2 a2.6,2.6 0 0 1 5.2,0 v2.2"/></g>`}</svg>`;
}
