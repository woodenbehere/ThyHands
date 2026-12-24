---
title: Tonight's card
summary: The theme, the night scene, the status, and the buttons to pray, mark or unmark.
shots: 390-light-1a-tonight
---
@@ ^
**`drawToday()`** builds the card for [[todayK|tonight]]. The status line says **Prayed tonight** if the prayers were finished in the app, or **Marked prayed tonight** if it was marked by hand, with the time.

@@ drawToday / $('prayBtn').onclick
**The buttons.** Mark and Unmark are never both there, so each is checked before it's wired. Unmarking asks first, and says that what you wrote stays.
