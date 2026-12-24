/* An icon for each prayer */
/* One icon for each part of the night prayers, in order: the same drawings as On My Knees and Rose Garden of Mary where the prayer is the same. */
const starPath = (x, y, r) =>
  `M${x},${y - r} L${x + r * 0.26},${y - r * 0.26} L${x + r},${y} L${x + r * 0.26},${y + r * 0.26} L${x},${y + r} L${x - r * 0.26},${y + r * 0.26} L${x - r},${y} L${x - r * 0.26},${y - r * 0.26}Z`;
const HEART = 'M0,20 C-21,5 -21,-12 -9,-12 C-4,-12 -1,-9 0,-6 C1,-9 4,-12 9,-12 C21,-12 21,5 0,20Z';
const PR_ICONS = {
  cross: `<circle class="hp-i" r="23"/><path class="hp-o" d="M-3.5,-17 h7 v10 h10 v7 h-10 v18 h-7 v-18 h-10 v-7 h10z"/>`,
  moon: mMoon(-3, 1, 19, 'hp-o') + `<path class="hp-i" d="${starPath(14, -13, 6)}"/>`,
  book: `<path class="hp-o" d="M0,-12 C-6,-17 -16,-18 -23,-15 V15 C-16,12 -6,13 0,18Z"/><path class="hp-o" d="M0,-12 C6,-17 16,-18 23,-15 V15 C16,12 6,13 0,18Z"/><path class="hp-c" d="M-17,-6 C-12,-8 -7,-8 -4,-6 M-17,1 C-12,-1 -7,-1 -4,1 M4,-6 C7,-8 12,-8 17,-6 M4,1 C7,-1 12,-1 17,1"/>`,
  sun: `<circle class="hp-o" r="10"/><circle class="hp-i" r="4.5"/><path class="hp-c" d="${[
    0, 45, 90, 135, 180, 225, 270, 315,
  ]
    .map(a => {
      const s = Math.sin((a * Math.PI) / 180),
        c = Math.cos((a * Math.PI) / 180);
      return `M${(14 * s).toFixed(1)},${(-14 * c).toFixed(1)} L${(21 * s).toFixed(1)},${(-21 * c).toFixed(1)}`;
    })
    .join(' ')}"/>`,
  candle: `<rect class="hp-o" x="-6.5" y="-5" width="13" height="25" rx="2"/><path class="hp-c" d="M0,-5 v-3 M-13,22 H13"/><path class="hp-i" d="M0,-8 C-5,-12 -4,-18 0,-24 C4,-18 5,-12 0,-8Z"/>`,
  hourglass: `<path class="hp-o" d="M-12,-19 H12 C12,-8 3,-4 3,0 C3,4 12,8 12,19 H-12 C-12,8 -3,4 -3,0 C-3,-4 -12,-8 -12,-19Z"/><path class="hp-i" d="M-7,17 H7 C6,11 2,8 0,7 C-2,8 -6,11 -7,17Z"/><path class="hp-c" d="M-16,-21 H16 M-16,21 H16"/>`,
  tear: `<path class="hp-o" d="M0,-22 C8,-10 15,-2 15,6 A15,15 0 0 1 -15,6 C-15,-2 -8,-10 0,-22Z"/><path class="hp-c" d="M0,-2 v15 M-5,3 h10"/>`,
  heart: `<path class="hp-o" d="${HEART}"/><path class="hp-i" transform="translate(0,2) scale(.45)" d="${HEART}"/>`,
  hands: `<circle class="hp-i" r="24"/><g transform="scale(.7) translate(0,2)"><path class="hp-o" d="M1,-24 C5,-23 7,-18 8,-11 L10.5,3 C11.2,7 12.5,9.5 15,11.5 L9.5,18.5 L1,12 Z"/><path class="hp-o" d="M-1,-24 C-5,-23 -7,-18 -8,-11 L-10.5,3 C-11.2,7 -12.5,9.5 -15,11.5 L-9.5,18.5 L-1,12 Z"/><path class="hp-i" d="M9.5,18.5 L15,11.5 L21,16 L15.5,23 Z"/><path class="hp-i" d="M-9.5,18.5 L-15,11.5 L-21,16 L-15.5,23 Z"/></g>`,
  rose: (() => {
    let o = '',
      n = '';
    for (let k = 0; k < 5; k++)
      o += `<ellipse class="hp-o" cx="0" cy="-11" rx="11" ry="13" transform="rotate(${k * 72})"/>`;
    for (let k = 0; k < 5; k++)
      n += `<ellipse class="hp-i" cx="0" cy="-6" rx="6.5" ry="8.5" transform="rotate(${k * 72 + 36})"/>`;
    return o + n + `<path class="hp-c" d="M0,-3 C4,-3 4,3 0,3 C-5,3 -5,-5 1,-6 C7,-6 8,4 1,7"/>`;
  })(),
  trinity: `<path class="hp-o" d="M-4,-23 h8 v10 h11 v8 h-11 v28 h-8 v-28 h-11 v-8 h11z"/>`,
  offer: `<path class="hp-i" transform="translate(0,-9) scale(.5)" d="${HEART}"/><path class="hp-o" d="M-23,-1 C-21,13 -11,19 0,19 C11,19 21,13 23,-1 C15,5 7,7 0,7 C-7,7 -15,5 -23,-1Z"/>`,
  stars: `<path class="hp-o" d="${starPath(-7, -6, 14)}"/><path class="hp-i" d="${starPath(12, -14, 7)}"/><path class="hp-i" d="${starPath(10, 12, 8)}"/>`,
  angel: `<circle class="hp-c" cx="0" cy="-17" r="5"/><path class="hp-o" d="M-2,14 C-6,0 -14,-8 -24,-12 C-22,0 -16,10 -2,14Z"/><path class="hp-o" d="M2,14 C6,0 14,-8 24,-12 C22,0 16,10 2,14Z"/><path class="hp-i" d="M0,-9 C3,-9 4,-6 4,-2 L3,12 L-3,12 L-4,-2 C-4,-6 -3,-9 0,-9Z"/>`,
  crown: `<path class="hp-o" d="M-20,10 L-23,-13 L-11,-2 L0,-19 L11,-2 L23,-13 L20,10Z"/><path class="hp-i" d="M-20,10 h40 v8 h-40z"/>`,
  family: [
    [0, -11],
    [-12, 9],
    [12, 9],
  ]
    .map(
      ([x, y]) =>
        `<path class="hp-o" vector-effect="non-scaling-stroke" transform="translate(${x},${y}) scale(.6)" d="${HEART}"/>`
    )
    .join(''),
};
