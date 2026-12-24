---
title: Moving to a prayer
summary: The one function behind every tap, swipe, key and controller button.
---
@@ ^
**`setStep(n)`** moves to having said `n` prayers, never below 0 or above 16. If you're writing, it takes the cursor out of the box first. That makes the browser send `change`, which updates the home screen and the achievements. Then it remembers the place ([[stepState]]).

@@ setStep / const os = secOf(
**Crossing into another section** closes the old one and opens the new. The icon just said pops, but only going forward.

@@ setStep / const sh = $('prayOverlay')
**Keeping it in view.** If the section's top has gone above the sheet's header, or is more than halfway down, the sheet scrolls to bring it to the top. After the last prayer it brings the finish button into view.
