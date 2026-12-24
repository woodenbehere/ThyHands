---
title: Writing in the sheet
summary: Saving on every keystroke, and catching up when you leave the box.
shots: 390-light-3-thanks
---
@@ ^
**`hintT`** is the timer that clears the little "Saved".

@@ "$('prayBody').addEventListener('input'"
**On every keystroke** the answer is saved by [[setEx]], using the box's own note of which answer and which night it's for. "Saved" shows for a second and a half. It appears whether or not the browser accepted the write, because [[save]] doesn't report a failure.

@@ "$('prayBody').addEventListener('change'"
**On leaving the box**, the home screen is redrawn and achievements are checked.
