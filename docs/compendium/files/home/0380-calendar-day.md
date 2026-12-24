---
title: One night of the calendar
summary: What happened on a night, and the buttons to write, pray, mark or unmark it.
shots: 390-dark-9-calendar-day
---
@@ ^
**`calDayK`** is the night on show; **`openCalDay(k)`** shows it.

@@ drawCalDay
**`drawCalDay()`**: whether and when it was prayed (no time for a night filled in later), its passage's theme, and the look back with its resolutions. The last button is **I prayed this night** or, in plum, **Unmark this night**.

@@ "$('calDayClose').onclick"
**The buttons.** Editing the look back comes back here afterwards (`back`). Opening the prayers opens that night's.

@@ "$('calDayAdd').onclick"
**Marking or unmarking.** Unmarking asks first; either answer brings you back to the day, because [[confirmBox]] is given something to do for each.
