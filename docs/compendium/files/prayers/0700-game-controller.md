---
title: The game controller
summary: Praying with a Bluetooth controller: ✕ for the next prayer, ○ to go back, the right stick to scroll.
---
The chapter [[moving-through|Moving through the prayers]] explains it from the user's side, with a live chart of the stick.

@@ ^
**`padStep(dir)`**: the same as a swipe, except that going forward after the last prayer presses the finish button.

@@ "(() => {"
The rest is in one function that runs at once, so its working variables stay private. `NEXT` and `BACK` are button numbers in the standard layout: 0 is ✕, 15 is D-pad →, 1 is ○, 14 is D-pad ←. `WIN` is a quarter of a second; `DEAD` and `MAXV` shape the stick.

@@ "'keydown',"
**One press, counted once.** Some phones turn a controller's buttons into keys or clicks as well. A key or a click made without a finger or mouse (`detail` is 0) that comes just after a controller press is swallowed.

@@ "const typing ="
**`act(dir)`** looks at what's in the middle of the screen. The prayers: take a step. Another pop-up: ✕ presses its **Thanks be to God** button if it's an achievement card. (The other two names it looks for belong to sibling apps.) **`fire(dir)`** notes the time, acts, and takes the focus off any button.

@@ "const canScroll ="
**`canScroll`** and **`scroller()`** find what the stick should scroll: the long box under the middle of the screen, else the open sheet, else the page. Nothing while the PIN screen is up.

@@ "function stick("
**`stick(y, dt)`** turns the stick's position into a distance for this frame. Fractions of a pixel are carried over in `acc`, or slow scrolling would never move.

@@ "function poll()"
**`poll()`** runs every frame while a controller is connected. It finds buttons that are down now and weren't a frame ago. Holding D-pad ↑ or ↓ counts as the stick pushed 85% of the way.

@@ "addEventListener('gamepadconnected'"
**A controller appears.** Browsers reveal one only after its first press, so that press is taken as the starting point and not acted on. If one is already there when the page loads, polling starts at once.
