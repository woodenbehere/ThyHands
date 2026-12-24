---
title: The service worker
summary: Works offline after the first visit, and picks up new versions.
---
See [[pin-backup-offline|The PIN, backups, installing and working offline]].

@@ ^
**`VERSION`** is the app's version and the name of its cache, and the one place the version is written. **`CORE`** is what's saved on the first visit.

@@ "self.addEventListener("install""
**Install**: save the core files, and take over at once.

@@ "self.addEventListener("activate""
**Activate**: delete every cache with another name, then start handling the open pages. "Every cache" includes those of the other apps at `woodenbehere.github.io`; see the [list of problems](#/issues).

@@ "self.addEventListener("fetch""
**Every request:**

- Anything but a GET passes through.
- `compendium/` is left alone.
- **The page**: the network first, saving a copy each time; with no connection, the saved copy. The copy is saved without checking that the answer was a good one.
- **The app's files and Google Fonts**: the saved copy at once, while a fresh one is fetched for next time. Here a bad answer isn't saved, except that the fonts' answers can't be inspected (`opaque`) and are taken on trust.
