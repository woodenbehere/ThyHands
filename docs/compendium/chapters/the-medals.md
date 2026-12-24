---
title: Drawing the medals
summary: A gold disc, a ring, an emblem and, if it isn't earned, a padlock: 25 medals from 14 drawings.
shots: 390-light-8d-medals 390-dark-8d-medals
---
Each medal is an SVG 72 units wide with its centre at 0, 0. [[medalSvg]] draws a disc, a thin ring, and an emblem from `MEDAL_ICON`. The 25 achievements share **14 emblems**: every streak is the same flame with a different number, every total the same moon.

```try
id: medals
title: The medals
kind: art
show: medalSvg, MEDAL_ICON
pull: BADGES
inputs: Earned = 1 | Locked = 0
ideas: Make the inner ring sit further out: change `r="26.5"` to `r="29"` | Add a third star to `moon` | Put the flame's number above it
---
for (const b of BADGES) svg(medalSvg(b, !!input), { width: 76, caption: b.name });
```

The shapes carry only **class names**, such as `m-moon` or `m-ink`. The stylesheet gives them their colours, and one extra class, `locked`, turns everything grey. So the drawing doesn't know whether it's been earned, apart from adding the padlock.

## A crescent in one path

The night scene cuts its crescent with a mask. The medals use a different way: [[mMoon]] draws the **outline** of a crescent as two arcs. The outer arc has the moon's radius and goes the long way round; the inner arc, 82% of that radius, comes back.

```try
id: crescent
title: A crescent from two arcs
kind: art
show: mMoon
inputs: Medal size = 15 | Large = 24
ideas: Change the inner arc: turn both `0.82`s into `0.9` for a thinner moon, `0.7` for a fatter one, and `1` to make it vanish (why?) | Swap `0 1 1` for `0 0 1` in the inner arc and see what "the long way round" means
---
svg(`<svg viewBox="-30 -30 60 60"><rect x="-30" y="-30" width="60" height="60" rx="8" fill="#2f2c63"/>${mMoon(0, 0, input)}</svg>`, { width: 220 });
```
