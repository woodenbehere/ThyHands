---
title: The words
summary: Where the prayers come from, how a prayer is written in the code, and how tonight's passage is chosen.
---
## Where they come from

The note at the top of [[data/0010-prayers.js]] says which texts are traditional and which were written for this app. The **Evening Prayer**, the **Prayer for Light** and the **Closing Prayer** were written for it. The rest are the traditional texts. The passages are in two public-domain Bibles, the Douay-Rheims (1899 American Edition) and the World English Bible.

## How a prayer is written

Each prayer is a list of lines, each with who says it: `all` for a line you pray, `rub` for a small grey note, `v` for a versicle and `r` for its response. [[lines]] turns the list into the page, so changing a prayer means changing only its words.

```try
id: lines
title: From a list of lines to the page
kind: logic
show: lines
pull: esc
ideas: Add a third line to the little prayer | Change the ℣ and ℟ signs to `Leader:` and `All:`
---
const prayer = [
  ['rub', 'Make the Sign of the Cross.'],
  ['v', 'Keep us, O Lord, as the apple of thine eye.'],
  ['r', 'Protect us under the shadow of thy wings.'],
  ['all', 'Amen.'],
];
print(lines(prayer).replace(/<\/p>/g, '</p>\n'));
```

## Tonight's passage

There are 31 passages, taken **one a night, in turn**. [[passageIdx]] counts the days from January 1, 2026 and takes the remainder after dividing by 31. So every phone shows the same passage on the same night, nothing has to be saved, and any night in the calendar can say which passage it had.

```try
id: passage
title: Which passage falls on which night?
kind: rules
show: passageIdx
pull: SCRIPTURE, daysBetween
ideas: Change the starting date and see every night shift | Look at a night before 2026: put `2025-12-31` in the list. The `+ n) % n` is what keeps it from going negative
---
const nights = ['2026-01-01', '2026-01-31', '2026-02-01', '2026-11-18', '2026-11-19', '2026-12-24', '2026-12-25'];
table(nights.map(k => { const p = SCRIPTURE[passageIdx(k)]; return [k, passageIdx(k) + 1, p.theme, p.dr.ref, p.web.ref]; }),
  ['Night', 'No.', 'Theme', 'Douay-Rheims', 'World English Bible']);
```

Because 31 nights make one round, a passage comes back on the same date in the month after a 31-day month. The references often differ between the two Bibles: they number many of the Psalms differently, which is why each passage carries a reference for each.

The **DR** and **WEB** buttons at the top of the sheet switch Bibles. The choice is remembered, and noted on the night when it's finished: that's how the **Both Bibles** achievement knows.
