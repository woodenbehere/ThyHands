---
title: Light, dark and auto
summary: The button in the header.
---
@@ ^
**`theme`** is `auto`, `light` or `dark`, remembered in its own key.

@@ applyTheme
**`applyTheme()`**: Auto removes `data-theme` from the page, so the phone's setting decides; the others set it. The button shows the current choice.

@@ "$('themeBtn').onclick"
The button goes to the next of the three. The last line applies the remembered theme as the page loads.
