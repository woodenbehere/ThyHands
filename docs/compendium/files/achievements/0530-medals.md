---
title: Drawing the medals
summary: Small shapes, the 14 emblems made from them, and the medal itself.
shots: 390-light-8d-medals
---
The chapter [[the-medals|Drawing the medals]] draws all of them live.

@@ ^
**The pieces**: `txt` (a number or word), `starP` (a star), `mFlame` (a flame) and `mCross` (a cross). Each takes a position and a size.

@@ mMoon
**`mMoon(x, y, r, cls)`**: a crescent as one outline of two arcs. The prayer icons use it too, with their own class.

@@ MEDAL_ICON
**`MEDAL_ICON`**: an emblem for each `icon` name. Each is a function of the achievement, so the same drawing can carry different numbers; long numbers get smaller type. `heart` and `check` also make room for a number only if there is one.

@@ medalSvg
**`medalSvg(b, on)`**: the disc, the ring and the emblem, and a padlock if it isn't earned.
