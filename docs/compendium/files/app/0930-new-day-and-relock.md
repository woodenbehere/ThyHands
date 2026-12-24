---
title: Locking again, and a new night
summary: What happens when the app comes back from the background, and at 4 AM.
---
@@ ^
**`hiddenAt`**: when the app went into the background. **`shownDay`**: the night the home screen was drawn for.

@@ "document.addEventListener('visibilitychange'"
**Coming back**: if a new night has begun, redraw. If it was away more than two minutes and there's a PIN, lock. Locking closes every pop-up.

@@ "setInterval("
**Once a minute** it also checks for a new night, for an app left open.
