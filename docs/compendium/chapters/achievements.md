---
title: The achievements
summary: The 25 achievements, and how each one's date is worked out from the history rather than remembered.
shots: 390-light-7-achievement 390-light-8d-medals
---
There are 25, listed in `BADGES` ([[achievements/0500-the-list.js]]):

| Kind | Which |
|---|---|
| **Nights in a row** | 3, 7, 14, 30, 40, 100, 365 |
| **Nights in all** | 1, 10, 50, 100, 365 |
| **Whole stretches** | A full week (Sunday to Saturday), a full calendar month, four Sundays in a row |
| **The look back** | First thanks, 100 gifts; first look back, 30 look backs |
| **Resolutions** | One kept, 30 kept |
| **Special** | Both Bibles, Morning and Evening, All Souls (November 2), Silent Night (December 24) |

## Worked out from the history

Nothing "unlocks" an achievement when it happens. [[earnedDates]] reads the whole history and works out **the date each was earned**. [[evalBadges]] compares that with what's stored in `state.badges`:

- there now, not before: **new**, so it gets a card and falling starlight;
- there before, not now (a night was unmarked): quietly taken away;
- there in both with a different date: the date is corrected.

So filling in a forgotten night can earn a streak, and unmarking a mistake takes it back, with no special code for either.

```try
id: earned
title: What has this history earned?
kind: rules
show: earnedDates
pull: BADGES, omk
inputs: 7 nights = 7 | 14, one missed = 14 | 30 nights = 30 | 45 nights = 45
ideas: Start the history on another date, so it takes in November 2 or December 24 | Finish every night with the same Bible and see what disappears | Remove the `if` line that skips a night
---
state = blankState();
const start = '2026-10-04';   // a Sunday
for (let i = 0; i < input; i++) {
  if (input === 14 && i === 5) continue;                 // the missed night
  const k = addDays(start, i);
  state.days[k] = { at: k + 'T21:40', src: 'app', bible: i % 4 ? 'dr' : 'web', set: false };
  if (i % 2) state.examen[k] = { thanks: ['Good weather', 'A finished job', ''], saw: '', fell: '', updatedAt: k + 'T21:30' };
}
const e = earnedDates();
const got = BADGES.filter(b => e[b.id]).sort((a, b) => (e[a.id] < e[b.id] ? -1 : 1));
table(got.map(b => [e[b.id].slice(0, 10), b.name, b.hint]), ['Earned', 'Achievement', 'For']);
print(got.length + ' of ' + BADGES.length);
```

## One exception

**Morning and Evening** depends on another app's data. If On My Knees were cleared, a strict reading of the history would take the achievement away. It's on a short list, `STICKY`, of achievements that are kept once earned, as long as there's any night in the history at all.

## The card

!shot 390-light-7-achievement | The first night prayed

New ones open one after another ([[nextBadge]]), each with **Thanks be to God**. Tapping a medal on the home screen opens the same card without the starlight, saying when it was earned or what it needs.
