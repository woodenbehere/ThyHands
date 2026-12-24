---
title: The calendar
summary: One month of nights: prayed, looked back, tonight, and still to come.
shots: 390-light-8b-calendar
---
@@ ^
**`calMonth`** is the month on show, or `null` for the current one. Setting it to `null` is how the app brings the calendar back to this month when the night changes.

@@ drawCal
**`drawCal()`** first works out the month's length and how many blanks come before the 1st. `new Date(y, m + 1, 0)` is "day 0 of next month", which is the last day of this one. You can go back at least twelve months, and as far as the first night prayed.

@@ drawCal / for (let d = 1
**Each night** is a button: indigo if prayed, ringed if it's tonight, starred if there's a look back, and switched off if it hasn't come. The label for a screen reader says all of that in words.

@@ drawCal / $('calCard').innerHTML
**The card**: the arrows, the grid, the legend, and the count for the month. A month is handled as one number (`year × 12 + month`), so going back from January needs no special case.

@@ "$('calCard').addEventListener('click'"
**Tapping a night** opens it.
