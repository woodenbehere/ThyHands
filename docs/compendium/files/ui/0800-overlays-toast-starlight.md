---
title: Pop-ups, short messages and starlight
summary: Opening and closing, the message at the bottom, and the celebration.
---
@@ ^
**`show(id)`** and **`hide(id)`**.

@@ "document.querySelectorAll('.overlay')"
**Tapping the dark area** around any pop-up closes it. For the achievement card that also drops the cards still waiting. **Escape** closes everything.

@@ toastT
**`toast(msg)`**: a short message at the bottom, for 3.2 seconds. One element is made the first time and used again; `role="status"` has screen readers read it out.

@@ celebrate
**`celebrate()`**: forty points of soft light fall for three to six seconds, each with its own size, drift, speed and start. They're ordinary elements, removed after eight seconds. Nothing happens if the phone is set to reduce motion.
