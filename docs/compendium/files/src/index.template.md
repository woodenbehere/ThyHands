---
title: The page
summary: The head, the cards, the PIN screen, the prayers sheet and every pop-up, waiting for the script.
shots: 390-light-1-home
---
@@ ^
**The head**: the viewport (`viewport-fit=cover` lets the page reach under the notch), the manifest and icons, evening indigo for the browser's bar, and a tiny stylesheet that applies before anything else, so `hidden` always hides. Then three Google Fonts. The build puts the stylesheet where it says `/*@@CSS@@*/`.

@@ "<body class="locked">"
**The home screen.** The page starts `locked`, so it's blurred from the first moment. The header has Install, the padlock and the theme button. Then two columns of cards; most are empty, for a draw function to fill.

@@ "<div class="sync">"
**The foot of the page**: Save a backup, Restore a backup, Change PIN and Clear history, then the credits, the version (`@@VERSION@@`), Donate and the envelope.

@@ "<div class="lock" id="lockScreen""
**The PIN screen**, over everything: a small drawing of the app's icon, the title and message, four dots and the keypad.

@@ "<div class="overlay" id="prayOverlay""
**The prayers sheet**: its header with the title, the two Bibles, the two text sizes and ×, and `prayBody`, which [[drawPrayers]] fills.

@@ "<div class="overlay" id="markOverlay""
**The other pop-ups**: marking a night, the confirm box, a calendar night, the install steps, the look back and an achievement. The achievement card sits above the rest.

@@ "/*@@JS@@*/"
The script goes at the end of the page, so every element it looks up already exists.
