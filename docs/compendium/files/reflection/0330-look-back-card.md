---
title: The look back card
summary: The summary of a look back, and the home screen's card.
shots: 390-light-1-home
---
@@ ^
**`exSumHtml(k, withResol)`** writes a look back as headings and text, leaving out whatever is empty. With `withResol` it adds the resolution made that night and the one from the night before, marked **Kept** or **Not kept** if it was answered. If nothing is written it returns empty text, which the calendar's day uses to hide the box.

@@ drawExam
**`drawExam()`** draws **Look Back on Today**: this morning's resolution from On My Knees if there is one, then either what's been written with an **Edit** button, or an invitation. Both buttons open [[openEx]].
