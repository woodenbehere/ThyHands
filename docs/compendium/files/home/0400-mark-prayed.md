---
title: Marking a night prayed
summary: For a night prayed without the app.
---
@@ ^
**`markK`** is the night being marked. **`openMark(k)`** words the dialog for tonight or for a past night.

@@ "$('markCancel').onclick"
**Cancel**, or **Mark prayed**, which counts it through [[addDay]] with `src: 'mark'`. Nights marked by hand count for streaks and totals, but not for **Both Bibles**, since no Bible was used in the app.
