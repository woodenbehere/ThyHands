---
title: Opening the sheet, text size and Bible
summary: Opening and closing the prayers, and the two settings in the header.
shots: 390-light-2-praying
---
@@ ^
**`redrawKeepingPlace()`** redraws the open sheet and puts the scroll back where it was.

@@ openPrayers
**`openPrayers(k)`** opens the sheet for a night, at the top. × closes it.

@@ FS_STEPS
**Six text sizes**, from 85% to 175%. `fsIdx` is the chosen one.

@@ applyFs
**`applyFs()`** sets one number, `--ps`, which the stylesheet multiplies into the sheet's sizes, and switches off **a** or **A** at the ends. **`stepFs(d)`** goes one size up or down and remembers it.

@@ "$('bibleBtn').addEventListener('click'"
**DR and WEB**: remember the choice, redraw, and say which Bible it is.

@@ "$('fsDown').onclick"
The two size buttons, and setting the remembered size when the page loads.
