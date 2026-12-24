/* The star and the gold check mark */
const STAR_PTS =
  '0.00,-7.50 1.88,-2.59 7.13,-2.32 3.04,0.99 4.41,6.07 0.00,3.20 -4.41,6.07 -3.04,0.99 -7.13,-2.32 -1.88,-2.59';
const starSvg = cls =>
  `<svg class="${cls}" viewBox="-8 -8 16 16" aria-hidden="true"><polygon class="refl-star" points="${STAR_PTS}"/></svg>`;
const checkSvg = () =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="var(--gold)"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="var(--gold-ink)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
