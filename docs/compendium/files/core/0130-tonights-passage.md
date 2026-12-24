---
title: Tonight's passage
summary: Choosing the passage for a night, and which Bible to show it in.
---
The chapter [[the-words|The words]] shows it as a table of nights.

@@ ^
**`passageIdx(k)`**: days since January 1, 2026, divided by the number of passages; the remainder is the position. Adding `n` and dividing again keeps it from being negative for earlier nights, since JavaScript's remainder of a negative number is negative.

@@ bible
**`bible`** is the chosen Bible, read from storage. Anything other than `web` means the Douay-Rheims.

@@ scripture
**`scripture(k)`** gathers a night's theme, reference, text and the Bible's name for the card and the prayers.
