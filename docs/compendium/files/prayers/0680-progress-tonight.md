---
title: How far you are tonight
summary: Remembering how many prayers are said, for each night, until the day changes.
---
@@ ^
**`secState`** holds the calendar day it belongs to, and a count for each night opened that day. It's read from storage at once, so closing the app halfway doesn't lose your place.

@@ stepMap
**`stepMap()`** returns the counts, starting afresh when the day has changed. It compares **calendar** days, not nights, so at midnight a night half prayed goes back to the start. That's on the [list of problems](#/issues).

@@ stepCount
**`stepCount(k)`**: prayers said on a night. A counted night always has all of them. **`stepState(k, n)`** sets and saves it.

@@ clearSecGold
**`clearSecGold(k)`** puts a night back to the beginning, when it's unmarked.
