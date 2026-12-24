---
title: Setup and the saved data
summary: The version, the storage keys, two tiny helpers, and loading the saved record.
---
The chapter [[saved-data|The saved data]] describes every field.

@@ ^
**`APP_VERSION`** is filled in by the build from [[sw.js]] and shown in the footer. **`REQUIRE_PIN`** decides whether a first visit must create a PIN; the build switches it off in the blank copy. The three **keys** name the app's places in `localStorage`; smaller settings add an ending to `LS_KEY`.

@@ $
**`$(id)`** finds an element by its id.

@@ esc
**`esc(s)`** makes text safe to put inside HTML by replacing `&`, `<`, `>` and `"`. Everything you type goes through it on its way to the screen.

@@ blankState
**`blankState()`**: an empty record, for a first visit and for clearing.

@@ state
**`state`** is the record everything reads and changes. It's loaded at once: if the stored text parses and has `days`, it's laid over a blank record, so missing fields are filled with empty ones. Any failure leaves the blank record.
