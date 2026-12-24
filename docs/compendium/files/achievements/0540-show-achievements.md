---
title: Showing the achievements
summary: The grid of medals, and the card that opens for one.
shots: 390-light-7-achievement 390-light-8d-medals
---
@@ ^
**`drawBadges()`** fills the grid. An earned medal shows its date (with the year if it isn't this one); a locked one shows what it needs.

@@ "$('badges').addEventListener('click'"
**Tapping a medal** opens its card.

@@ badgeQueue
**`badgeQueue`**: cards waiting to be shown. **`showBadges(list, fresh)`** fills it; `fresh` means just earned.

@@ nextBadge
**`nextBadge()`** shows the next card, or closes when there are none left. A fresh one says **Achievement unlocked** and brings starlight; one opened by tapping says **Achievement** or **Not yet earned**.

@@ "$('badgeOk').onclick"
The card's button goes on to the next.
