---
title: Moving through the prayers
summary: Tapping, swiping, arrow keys and a game controller, all ending in the same function.
shots: 390-light-2-praying
---
There are several ways to go on to the next prayer, and all of them end in [[setStep]], which sets the number of prayers said and brings the sheet up to date.

| Way | Forward | Back |
|---|---|---|
| Buttons in the box | **Amen ›** | **‹ Back** |
| Swiping the box | Left | Right |
| The icons | Tap any later icon to say everything through it | Tap the last one said to take it back |
| Arrow keys | → | ← |
| Game controller | ✕ or D-pad → | ○ or D-pad ← |

Tapping an earlier icon that isn't the last one said also moves you there: it sets the place to just after that prayer.

[[setStep]] also closes one section and opens the next when you cross between them, pops the icon just said, and scrolls so the section's title and icons are at the top when they've gone out of view.

## Swiping

- `touchstart` notes where the finger went down. A touch that starts in a writing box is ignored, so you can move the cursor.
- `touchmove` waits for 8 pixels of movement, then decides: more sideways than up and down is a swipe; otherwise the sheet scrolls as usual. During a swipe the box follows at **half** the finger's distance and fades a little.
- `touchend` counts it if the finger travelled at least **50 pixels** sideways ([[endSwipe]]).

## A game controller

A Bluetooth controller, such as a PlayStation DualSense, can pray hands-free ([[prayers/0700-game-controller.js]]). Besides the buttons above, the **right stick** (or holding D-pad ↑ ↓) scrolls a long prayer; when all sixteen are said, ✕ presses the finish button; and ✕ closes an achievement card.

Browsers send no event when a controller button is pressed. While one is connected, the code looks at it on **every frame** of the screen and compares it with the frame before.

The stick isn't used directly. Small drift is ignored (the *dead zone*), and the rest is **squared**, so a light touch creeps and a full push moves quickly:

```try
id: stick
title: The right stick's scrolling speed
kind: logic
inputs: Squared, as in the app = 2 | Straight line = 1 | Cubed = 3
ideas: Set `DEAD` to 0 and see how fast a slightly drifting stick would scroll | Change `MAXV` to 3000
---
// the same sum as stick() in 0700-game-controller.js
const DEAD = 0.22, MAXV = 1500;
const speed = m => (m < DEAD ? 0 : Math.pow((m - DEAD) / (1 - DEAD), input) * MAXV);
const push = Array.from({ length: 21 }, (_, i) => i / 20);
chart({ title: 'Pixels a second, by how far the stick is pushed', labels: push, series: [{ name: 'speed', values: push.map(speed) }] });
print('Pushed a third of the way: ' + Math.round(speed(0.33)) + ' px a second. Half way: ' + Math.round(speed(0.5)) + '. All the way: ' + Math.round(speed(1)) + '.');
```

Some phones turn a controller's buttons into Enter or arrow keys as well. A key and a button within a quarter of a second of each other count as **one** press.

## Not while you're writing

The arrow keys and the controller do nothing while the cursor is in a writing box, and a swipe can't begin in one. The **Amen** button still works there.
