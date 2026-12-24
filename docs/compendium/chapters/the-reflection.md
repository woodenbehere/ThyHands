---
title: The reflection on the day
summary: Three gifts, where I saw God, where I fell short: how the look back is asked, saved as you type, and shown.
shots: 390-light-3-thanks 390-light-4-look-back 390-dark-10-look-back-dialog
---
The look back is an *examen*: a short review of the day with God. In the code it's called `examen`, or `ex` for short.

## Three questions

- **I thank You, Lord, for…** up to three gifts, each on its own line, up to 200 characters.
- **Where did I see God today?**
- **Where did I fall short?**

There's one function that draws the boxes, [[exFields]], and it's used in both places you can write:

| Where | When it saves |
|---|---|
| **In the night prayers**, at Give Thanks and at Look Back on the Day | On every keystroke |
| **In the look back dialog**, from the home screen or a day of the calendar | When you press **Save** |

!shot 390-light-4-look-back | The third prayer of the second section

## Saved as you type

In the prayers sheet each box carries its question, its number and its night in `data-` attributes. One listener on the whole sheet reads them and calls [[setEx]], and a small **Saved** appears for a second and a half ([[prayers/0660-writing-in-the-sheet.js]]).

The home screen behind isn't redrawn on every letter. That waits until you leave the box, when the browser sends `change`. It's also when a new achievement is noticed, so its card can open in the middle of the prayers.

The dialog is different: nothing is kept until **Save**. Tapping outside it, or pressing Escape, closes it without asking, and what was typed is gone. That's on the [list of problems](#/issues).

## What counts as a look back

A night *has* a look back if **any** of the boxes holds something other than spaces ([[exHas]]). When the last word is deleted, [[setEx]] removes the whole record, so an emptied look back leaves no trace: no star on the calendar, no credit toward **30 Looks Back**.

```try
id: look-back
title: What counts as a look back?
kind: rules
show: exGet, thanksOf, exHas
ideas: Ask for more: make `exHas` need both `saw` and `fell` | Count gifts that are only spaces by removing `.trim()` from `thanksOf`
---
const nights = {
  'Nothing written': undefined,
  'One gift': { thanks: ['A quiet morning', '', ''], saw: '', fell: '' },
  'Only spaces': { thanks: ['  ', '', ''], saw: ' ', fell: '' },
  'Where I saw God': { thanks: ['', '', ''], saw: 'A kind word at the right moment.', fell: '' },
  'All of it': { thanks: ['Good weather', 'A finished job', 'Time with family'], saw: 'In the quiet before dinner.', fell: 'I spoke before I listened.' },
};
state = blankState();
table(Object.entries(nights).map(([what, e]) => {
  if (e) state.examen[what] = e;
  return [what, thanksOf(what).length, exHas(what) ? 'yes ★' : 'no'];
}), ['Night', 'Gifts counted', 'Has a look back?']);
```

## Where it shows

[[exSumHtml]] writes the summary used on the home screen's card and in the calendar's day. The calendar puts a gold star on the night, and **Recent Nights** shows the first gift.

## Private by design, up to a point

A look back can hold things meant for God and a confessor. It stays on the phone and behind the PIN, and is never sent anywhere. But the PIN is a [[pin-backup-offline|privacy screen, not encryption]], and a backup file holds it all as plain text.
