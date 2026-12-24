---
title: Dates
summary: A night that runs from 4 AM to 4 AM, and the helpers that move and format dates.
---
The chapter [[nights-and-streaks|Nights, dates and streaks]] has a live example.

@@ ^
**`NIGHT_ENDS`**: the hour a new night begins, 4 AM. **`pad`** writes 7 as `07`.

@@ dk
**`dk(d)`**: a date as `YYYY-MM-DD`, by the phone's clock.

@@ nightK
**`nightK(d)`**: the night a moment belongs to: the date it was four hours earlier.

@@ fromDk
**`fromDk(k)`** turns the text back into a date, at midnight on this phone. It builds the date from its three numbers on purpose: given the text itself, JavaScript would read it as midnight in Greenwich, which in the Americas is the evening before.

@@ addDays
**`addDays(k, n)`** moves a night by whole days. It lets the calendar do the sum (`setDate`), so months, leap years and clock changes come out right.

@@ todayK
**`todayK()`** is tonight. **`daysBetween(a, b)`** rounds, because a day is 23 or 25 hours long when the clocks change.

@@ fmtDate
**Dates for reading**: `fmtDate` ("Wed, Nov 18, 2026"), `fmtLong` ("Wednesday, November 18"), `fmtShort` ("Nov 18") and `fmtTime` ("9:40 PM"). The `undefined` means "however this phone writes dates". **`num`** adds thousands separators.
