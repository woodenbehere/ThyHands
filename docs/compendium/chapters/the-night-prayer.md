---
title: The night prayer
summary: Sixteen prayers in four sections, one box that shows the one you're on, and one number that remembers your place.
shots: 390-light-2-praying 390-light-6-all-said 390-light-11-gold
---
## Sixteen prayers, four sections

| Section | Prayers |
|---|---|
| **1. Opening Prayers** | Sign of the Cross, Evening Prayer, Tonight's Scripture |
| **2. Looking Back on My Day** | Give Thanks, Prayer for Light, Look Back on the Day, Act of Contrition, Tomorrow I Will… |
| **3. Traditional Prayers** | Our Father, Hail Mary, Glory Be, Night Prayer of St. Augustine |
| **4. Into Thy Hands** | Into Thy Hands, Guardian Angel Prayer, Hail Holy Queen, Closing |

The order is the list `PR_STEPS`; the sections are `PR_SECS`, which say only where each begins and ends ([[prayers/0620-steps-and-sections.js]]). The second section is a traditional examen: thanks, light, review, sorrow, resolve.

## One number

Your place is **a single number from 0 to 16**: how many prayers are said. Everything on the sheet is worked out from it by [[drawSteps]]:

- icons before it are filled in, the one at it is outlined on a pale disc, the rest are plain outlines;
- a section whose end it has passed gets a gold title and number;
- the box sits in the section it falls in, and shows that prayer;
- at 16 every icon is gold, and the box says **All prayers said**.

```try
id: one-number
title: One number decides everything on the sheet
kind: rules
show: PR_SECS, secOf
pull: PR_STEPS, PR_N
ideas: Move Tomorrow I Will… into section 3: change both 8s to 7 | Give Hail Holy Queen to the Traditional Prayers by changing both 12s: which other prayers move with it?
---
const rows = [];
for (let c = 0; c <= PR_N; c++) {
  const all = c >= PR_N, s = secOf(Math.min(c, PR_N - 1));
  const gold = PR_SECS.filter(x => all || c >= x.to).length;
  rows.push([c, `${s + 1}. ${PR_SECS[s].title}`, all ? 'All prayers said' : PR_STEPS[c].title, gold]);
}
table(rows, ['Said', 'Open section', 'The box shows', 'Sections gold']);
```

Sections are ordinary folding panels, so you can open another to look ahead. The box stays where you are.

## The icons

Each prayer has a small drawing, shared with On My Knees and Rose Garden of Mary where the prayer is the same: the rose for the Hail Mary, praying hands for the Our Father.

```try
id: prayer-icons
title: The sixteen icons
kind: art
show: PR_ICONS
pull: PR_STEPS, starPath, HEART, mMoon
ideas: Give the Hail Mary's rose six petals: change `k < 5` to `k < 6` and `k * 72` to `k * 60` | Shrink the candle's flame | Add a second small star beside the moon with another `starPath`
---
for (const s of PR_STEPS) svg(`<svg viewBox="-26 -26 52 52">${PR_ICONS[s.icon]}</svg>`, { width: 62, caption: s.title });
```

They're drawn in three classes, so the stylesheet decides the colours: `hp-o` for the main shapes, `hp-i` for inner ones, `hp-c` for lines.

## Finishing

Saying all sixteen doesn't count the night. The **finish button** at the bottom does ([[bindDone]]), so a night is counted on purpose. It's there from the start, and can be pressed at any point.

Once counted, the night is all gold and its prayers are locked: going back shows "Unmark the night to change its prayers". **Unmark this night** returns it to the beginning, but keeps what you wrote.

!shot 390-light-11-gold | A counted night

A past night can be opened from the calendar and prayed or finished in the same way. A night still to come can't: its dates in the calendar don't respond.
