---
title: Saving, and reading On My Knees
summary: Writing the record back, and looking up this morning's resolution in the sibling app.
---
@@ ^
**`save()`** notes the time and writes the whole of [[state]]. If the browser refuses (storage full, or a private window that doesn't allow it), the error is swallowed and nothing says so.

@@ omk
**`omk()`** reads the record of **On My Knees**, which is there only if that app is used on the same site. It returns the record or `null`, and never writes.

@@ omkResol
**`omkResol(k)`**: the resolution made that morning, or empty text. The checks run left to right and stop at the first thing missing.
