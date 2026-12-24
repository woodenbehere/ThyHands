---
title: Nights prayed
summary: The list of nights, streaks, counting a night and unmarking one.
---
@@ ^
**`prayedKeys()`**: the nights prayed, oldest first. Sorting the text puts them in date order.

@@ streaks
**`streaks()`**: the current run of nights and the longest. The chapter [[nights-and-streaks|Nights, dates and streaks]] explains both, with a live example.

@@ addDay
**`addDay(k, o)`** counts a night. For tonight it notes the time now. For a past night the real time isn't known, so it uses 9 PM and sets `set`, which tells the calendar not to show a time. Then it saves, redraws, and looks for new achievements.

@@ unmarkDay
**`unmarkDay(k)`** takes a night back: the record goes, its place in the prayers returns to the start ([[clearSecGold]]), and achievements that no longer hold are taken away without a card. The look back and the resolution stay.
