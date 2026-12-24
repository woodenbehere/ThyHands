/* The night scene */
/* =====================================================================
   The night: a cross on a hill at dusk. Before you pray the moon waits
   below the hill; once you have prayed, it has risen and the stars shine.
   ===================================================================== */
function nightSvg(risen) {
  const pts = [
    [22, 22],
    [52, 48],
    [84, 14],
    [118, 36],
    [150, 12],
    [186, 30],
    [214, 10],
    [262, 26],
    [296, 46],
    [36, 78],
    [100, 64],
    [192, 84],
    [280, 74],
    [136, 86],
    [70, 100],
    [300, 14],
  ];
  const stars = pts
    .map(
      ([x, y], i) =>
        `<circle cx="${x}" cy="${y}" r="${i % 4 ? 1 : 1.5}" fill="#fff" opacity="${risen ? 0.95 : i % 3 ? 0 : 0.45}"/>`
    )
    .join('');
  return `<svg class="night${risen ? ' risen' : ''}" viewBox="0 0 320 170" role="img" aria-label="${risen ? 'The moon has risen over the cross and the stars are out' : 'Dusk falls behind the cross on the hill'}">
  <defs><linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset=".6" style="stop-color:var(--sky2)"/><stop offset="1" style="stop-color:var(--sky3)"/></linearGradient>
  <radialGradient id="nglow"><stop offset="0" stop-color="#fff6d8" stop-opacity=".55"/><stop offset=".55" stop-color="#fff0c8" stop-opacity=".12"/><stop offset="1" stop-color="#fff0c8" stop-opacity="0"/></radialGradient>
  <mask id="ncres"><rect x="180" y="0" width="100" height="120" fill="#fff"/><circle cx="242" cy="44" r="17" fill="#000"/></mask></defs>
  <rect width="320" height="170" fill="url(#nsky)"/>
  <rect class="dark" width="320" height="170" fill="#05061a" opacity="${risen ? 0.45 : 0}"/>
  <g class="stars">${stars}</g>
  <g class="moon" style="transform:translateY(${risen ? 0 : 78}px)"><circle cx="232" cy="50" r="46" fill="url(#nglow)"/><circle cx="232" cy="50" r="19" style="fill:var(--moon,#f6efd6)" mask="url(#ncres)"/></g>
  <path d="M0,118 Q70,98 150,112 T320,104 V170 H0Z" style="fill:var(--hill2)"/>
  <path d="M0,150 Q160,96 320,150 V170 H0Z" style="fill:var(--hill)"/>
  <rect x="156.5" y="50" width="7" height="76" rx="1" style="fill:var(--hill)"/><rect x="142" y="66" width="36" height="7" rx="1" style="fill:var(--hill)"/>
</svg>`;
}
