---
title: The look back's data
summary: Reading a look back safely, deciding whether there is one, and writing one answer.
---
The chapter [[the-reflection|The reflection on the day]] has a live example of the rules.

@@ ^
**`exGet(k)`** returns a night's look back with every field present, even when there's none, so the code that draws never has to check.

@@ thanksOf
**`thanksOf(k)`**: the gifts actually written, without blank lines.

@@ exHas
**`exHas(k)`**: whether anything at all was written.

@@ setEx
**`setEx(k, part, val)`** writes one answer. `part` is `thanks` (with `val` saying which of the three), `saw` or `fell`. It stamps the time, and if nothing is left afterwards it removes the record.

It saves but doesn't redraw, because it runs on every keystroke in the prayers.
