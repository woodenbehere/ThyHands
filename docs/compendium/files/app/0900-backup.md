---
title: Backup and restore
summary: Saving the history as a file, and putting one back.
---
@@ ^
**Save a backup**: the whole of [[state]] as readable JSON, downloaded by pressing a link that's made for the purpose and removed half a second later.

@@ "$('importBtn').onclick"
**Restore a backup** opens the phone's file picker. The file must parse and have `days`; then it **replaces** the history, with no question asked, and everything is redrawn. Clearing `value` at the end lets the same file be chosen twice.

The record is saved before the rest of it has been checked. A damaged file that has `days` but is broken elsewhere would be saved and then reported as "not a backup". See the [list of problems](#/issues).
