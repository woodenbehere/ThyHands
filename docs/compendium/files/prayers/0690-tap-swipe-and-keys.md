---
title: Tapping, swiping and arrow keys
summary: Three ways to move, all leading to setStep().
---
The chapter [[moving-through|Moving through the prayers]] compares them.

@@ ^
**`COUNTED`**: what's said when you try to go back in a night that's been counted.

@@ "$('prayBody').addEventListener('click'"
**Taps.** An icon says every prayer through it, or takes it back if it was the last one said. The box's buttons go one way or the other. One listener covers them all, however often they're redrawn.

@@ swipe
**A swipe begins**: `swipe` holds the box, where the finger went down, and whether it has turned out to be sideways. Two fingers, or a finger in a writing box, isn't a swipe. `passive` promises the browser that the listener won't stop the page scrolling.

@@ "'touchmove',"
**While it moves**: after 8 pixels, decide whether it's sideways. If it is, the box follows at half the distance and fades, to no less than half.

@@ endSwipe
**`endSwipe()`** lets the box glide back, and if the finger went 50 pixels or more, takes a step.

@@ "$('prayBody').addEventListener('touchend'"
The finger lifts, or the phone interrupts the touch (`touchcancel`), which puts the box back without a step.

@@ "document.addEventListener('keydown'"
**Arrow keys**, when the prayers are open, no question is being asked, and you aren't writing. It checks for the confirm box but not for an achievement card, so an arrow key pressed while one is showing moves the prayers behind it.
