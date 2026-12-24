---
title: Colours and layout
summary: The palette in light and dark, and two columns on a wide screen.
---
The chapter [[styles-and-themes|Colours, themes and layout]] explains the names.

@@ ^
**The light palette and the three typefaces**, each with a name the rest of the stylesheet uses.

@@ "@media (prefers-color-scheme: dark)"
**The dark palette**, twice with the same values: once when the phone is dark and the app hasn't been set to light, and once when the app has been set to dark. A change to one has to be made to the other.

@@ "@media (min-width: 640px)"
**From 640 pixels wide**: a page up to 1040 pixels, and two columns. There's no matching rule for narrower screens, which is why the cards touch the edges on a phone; see the [list of problems](#/issues). Then buttons inherit the page's type, and whatever has keyboard focus gets an outline.
