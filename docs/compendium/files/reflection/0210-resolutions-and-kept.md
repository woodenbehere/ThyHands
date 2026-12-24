---
title: Resolutions, and whether they were kept
summary: Reading and setting tomorrow's resolution, and asking about last night's.
---
The chapter [[tomorrow-i-will|Tomorrow I will…]] explains which night each is filed under.

@@ ^
**`resolGet(k)`**: the resolution made on a night, or empty text.

@@ setResol
**`setResol(k, text)`** saves one, or removes it if the text is empty. Editing keeps the original time. Then the home screen, the achievements and, if it's open, the prayers sheet are brought up to date.

@@ keptGet
**`keptGet(k)`** is `yes`, `no` or empty. **`setKept(k, v)`** records an answer; giving the same answer twice takes it back.

@@ keptHtml
**`keptHtml(k)`**: the "Last night you resolved…" box with its two buttons, or nothing if no resolution was made the night before. It's used on the home screen and in the prayers. `aria-pressed` marks the chosen button, for the stylesheet and for screen readers alike.

@@ "document.addEventListener('click', e => {"
**The two buttons**, wherever they appear: one listener on the whole page finds them and reads the night from the row. The message appears only when the answer has changed to that one, not when it's being taken back.
