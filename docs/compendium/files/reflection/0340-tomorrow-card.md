---
title: The "Tomorrow I will…" card
summary: Choosing a suggestion, writing your own, and changing your mind.
shots: 390-light-5-tomorrow
---
@@ ^
**`editing`** is true while you're writing your own on the card.

@@ chipsHtml
**`chipsHtml(k)`**: the suggestions as buttons, the current choice highlighted. The night is on the box around them, so one listener serves the home screen and the prayers.

@@ drawResol
**`drawResol()`**, while **editing**: a writing box with Cancel and Save, and the cursor already in it. Saving an empty box clears the resolution.

@@ drawResol / c.innerHTML = `${kept}
**Otherwise**: last night's resolution first, then tonight's choice, or the suggestions if there's none. **Choose another** removes the choice, which brings the suggestions back.

@@ "document.addEventListener('click', e => {"
**A suggestion was tapped**, here or in the prayers: save it.
