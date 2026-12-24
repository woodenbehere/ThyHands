---
title: Tomorrow I will…
summary: One resolution a night, whether it was kept, and the thread that runs through On My Knees each morning.
shots: 390-light-5-tomorrow
---
The examen ends by looking forward: **one thing** to do better tomorrow. Choose one of eight suggestions ([[data/0020-resolutions.js]]) or write your own on the home screen.

!shot 390-light-5-tomorrow | Choosing one in the prayers

## Made one night, answered the next

A resolution is filed under the night it was **made**. The next night the app asks about it: *Last night you resolved…*, with **I kept it** and **Not today** ([[keptHtml]]). The answer is filed under the night it's **given**.

| Night | `resolutions` | `kept` |
|---|---|---|
| Tuesday | "Thank God at midday." | |
| Wednesday | "Listen fully before I answer." | `yes` (about Tuesday's) |
| Thursday | | `no` (about Wednesday's) |

Pressing the same answer again takes it back ([[setKept]]). "Not today" gets a kind word (*Tomorrow is a new day. Begin again.*).

Because a resolution shows only for the **following** night, a missed night means it's never asked about. Opening the missed night from the calendar, and its prayers, still offers the question.

## With On My Knees

**On My Knees** has resolutions of its own, made in the morning. When both apps are used on the same site, their data sits in the same `localStorage`, so this one can look ([[omkResol]]). In the evening it shows *This morning you resolved…* on the look back card and in the prayers. It only reads. If On My Knees isn't there, the lookup finds nothing and the line doesn't appear.

It's also how the **Morning and Evening** achievement works: a day with a prayed morning there and a prayed night here.
