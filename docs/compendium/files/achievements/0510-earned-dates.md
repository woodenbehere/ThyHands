---
title: When each achievement was earned
summary: Reads the whole history and works out a date for every achievement it has earned.
---
The chapter [The achievements](#/chapter/achievements) has a live example that runs this on a made-up history.

@@ ^
**`STICKY`**: achievements kept once earned, even if the reason is gone.

@@ earnedDates
**`earnedDates()`** fills `e` with a date for each achievement earned. Three helpers: `at(k)`, when a night was counted; `firstAt(list)`, when the last of a list of nights was counted, or `null` if any is missing; and `earliest(id, v)`, which keeps the earlier of two dates.

@@ earnedDates / let run = 0
**Streaks and totals.** Walking the nights in order, each streak is dated by the night that reached it, the first time. The 50th night in all is simply the 50th in the list.

@@ earnedDates / const months = {}
**Particular nights.** For each Sunday, were all seven nights from it prayed? November 2, December 24, and nights whose morning was prayed in On My Knees.

@@ earnedDates / for (const m in months)
**A full month**: as many nights as the month has days. **Four Sundays**: the Sunday nights are walked like a streak, seven days apart.

@@ earnedDates / const dr = keys
**Both Bibles**: the first night finished in the app with each. It's earned on the later of the two.

@@ earnedDates / let tc = 0
**Gifts and look backs**, in order of the nights they belong to. These use `updatedAt`, the last time a look back was *changed*, so editing an old one moves the date of the achievement it earned.

@@ earnedDates / const kp =
**Resolutions kept**, by when each was answered.
