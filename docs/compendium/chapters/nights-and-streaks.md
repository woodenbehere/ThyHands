---
title: Nights, dates and streaks
summary: Why a night runs from 4 AM to 4 AM, how nights are written, and how nights in a row are counted.
---
## A night runs from 4 AM to 4 AM

Night prayer is often said after midnight. If the app went by the calendar, prayers at 12:20 AM would count for the wrong night. So [[nightK]] takes **four hours off the clock** before reading the date. At 12:20 AM on the 19th it's still the night of the 18th; at 4:00 AM the new night begins.

```try
id: night-key
title: Which night does this time belong to?
kind: rules
show: NIGHT_ENDS, nightK, dk
ideas: Set `NIGHT_ENDS` to 0 to go by the calendar, and watch the 12:20 AM row | Try 12: when would a morning prayer count then?
---
const times = ['2026-11-18T17:30', '2026-11-18T21:40', '2026-11-18T23:59', '2026-11-19T00:20', '2026-11-19T03:59', '2026-11-19T04:00', '2026-11-19T07:15'];
table(times.map(t => [t.replace('T', ' '), dk(t), nightK(t), dk(t) === nightK(t) ? '' : 'still the evening before']),
  ['Clock', 'Calendar day', 'Night it counts for', '']);
```

One thing doesn't follow this rule: the progress through tonight's prayers is kept by the **calendar** day, so it goes back to the start at midnight. That's on the [list of problems](#/issues).

## Nights as text

A night is written `YYYY-MM-DD` by [[dk]], in the phone's own time zone. [[fromDk]] turns the text back into a date, [[addDays]] moves it by whole days, and [[daysBetween]] counts the days between two. `daysBetween` rounds, because two midnights are 23 or 25 hours apart when the clocks change.

## Nights in a row

[[streaks]] finds two numbers:

- **Longest streak**: walk the prayed nights in order, adding one while each is the night after the last, and starting again at 1 after a gap.
- **Nights in a row**: start at tonight if it's prayed, or **last night** if it isn't yet, and count back until a night is missing. Tonight isn't over, so a streak isn't broken just because you haven't prayed yet.

```try
id: streaks
title: Counting nights in a row
kind: logic
show: streaks
inputs: Prayed tonight = 0 | Not yet tonight = 1 | Missed last night too = 2
ideas: Take 5 out of the `prayed` list and watch both numbers | Make a streak need tonight: replace `state.days[addDays(t, -1)] ? addDays(t, -1) : null` with `null`
---
const t = todayK();
const prayed = [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12];   // how many nights ago
state = blankState();
for (const ago of prayed) if (ago >= input) state.days[addDays(t, -ago)] = { at: '', src: 'app' };
const s = streaks();
table([[s.cur, s.longest, prayedKeys().length]], ['Nights in a row', 'Longest streak', 'Nights prayed']);
print(prayedKeys().join('  '));
```

## When the night changes while the app is open

[[app/0930-new-day-and-relock.js]] checks once a minute, and whenever the app comes back to the front, whether the night has changed. If it has, the home screen is redrawn.
