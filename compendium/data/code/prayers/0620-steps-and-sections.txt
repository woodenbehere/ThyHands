/* The 16 prayers and their four sections */
const PR_STEPS = [
  { id: 'sign', icon: 'cross', title: 'Sign of the Cross' },
  { id: 'evening', icon: 'moon', title: 'Evening Prayer' },
  { id: 'scrip', icon: 'book', title: 'Tonight’s Scripture' },
  { id: 'thanks', icon: 'sun', title: 'Give Thanks' },
  { id: 'light', icon: 'candle', title: 'Prayer for Light' },
  { id: 'review', icon: 'hourglass', title: 'Look Back on the Day' },
  { id: 'contrition', icon: 'tear', title: 'Act of Contrition' },
  { id: 'resol', icon: 'heart', title: 'Tomorrow I Will…' },
  { id: 'father', icon: 'hands', title: 'Our Father' },
  { id: 'hail', icon: 'rose', title: 'Hail Mary' },
  { id: 'glory', icon: 'trinity', title: 'Glory Be' },
  { id: 'augustine', icon: 'stars', title: 'Night Prayer of St. Augustine' },
  { id: 'hands', icon: 'offer', title: 'Into Thy Hands' },
  { id: 'angel', icon: 'angel', title: 'Guardian Angel Prayer' },
  { id: 'queen', icon: 'crown', title: 'Hail, Holy Queen' },
  { id: 'closing', icon: 'family', title: 'Closing' },
];
const PR_N = PR_STEPS.length;
/* The night prayers in four parts, like the sections of Rose Garden of Mary; each has its own icon row. */
const PR_SECS = [
  { title: 'Opening Prayers', sub: 'Sign of the Cross, Evening Prayer, Scripture', from: 0, to: 3 },
  { title: 'Looking Back on My Day', sub: 'Thanks, light, look back, contrition, tomorrow', from: 3, to: 8 },
  { title: 'Traditional Prayers', sub: 'Our Father, Hail Mary, Glory Be, St. Augustine', from: 8, to: 12 },
  { title: 'Into Thy Hands', sub: 'Entrusting the night to God', from: 12, to: 16 },
];
const secOf = i => PR_SECS.findIndex(s => i >= s.from && i < s.to);
