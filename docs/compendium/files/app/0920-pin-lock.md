---
title: The PIN lock
summary: Creating, entering and changing the PIN, clearing history, and a forgotten PIN.
shots: 390-light-0-pin
---
Read [[pin-backup-offline|The PIN, backups, installing and working offline]] first: it explains what the PIN does and doesn't protect.

@@ ^
**`pinRec`**: the saved PIN record, `{ salt, hash }`, or `null`.

@@ h53
**`h53(str)`**: a fast 53-bit hash: two running values mixed with each character, then folded together. The same text always gives the same result. **`hashPin`** hashes the salt, the PIN and a fixed word, so two phones with the same PIN store different values.

@@ lockMode
**What the lock screen is doing**: `enter`, `create` then `confirm`, `change` (the current PIN first), or `clear` (the PIN before clearing). `entry` is the digits so far; `fails` counts wrong tries.

@@ setLockText
**`setLockText`** and **`drawDots`**: the title, the message, and the four dots.

@@ lock
**`lock(mode)`** closes every pop-up, blurs the page and makes it `inert`, so it can't be tapped or reached with a keyboard. **Cancel** shows only where backing out makes sense, and **Forgot PIN?** only when unlocking.

@@ unlock
**`unlock()`** puts the page back.

@@ bad
**`bad(msg)`**: a wrong PIN shakes the dots. Reading `offsetWidth` makes the browser notice that the shake was removed, so adding it again plays it again.

@@ clearAll
**`clearAll()`** is meant to empty the history, save and redraw. It calls **`saveSec()`, which doesn't exist**, so it stops with an error halfway: the record in memory is blank, but the saved one isn't, and the PIN screen stays up. After reloading, the history is all still there. The comment above the line keeps the linter from failing every check until it's fixed. It's on the [list of problems](#/issues).

@@ submitPin
**`submitPin()`**, after the fourth digit:

- **clear**: the right PIN clears; a wrong one deletes nothing.
- **enter** and **change**: the right PIN unlocks, or asks for the new one. After three wrong tries the message is gentler.
- **create**, then **confirm**: if they match, a new salt is made and the hash is stored. If not, start again.

@@ press
**`press(k)`**: a digit, or delete. The fourth waits 140 milliseconds, so its dot can be seen to fill. The keypad and the number keys both come here.

@@ "$('lockCancel').onclick"
**The buttons.** Cancel; the padlock in the header; and **Clear history**, which says so if there's nothing to clear, asks for the PIN if there is one, and otherwise just asks.

@@ "$('changePinBtn').onclick"
**Change PIN** (or Set a PIN).

@@ "$('forgotBtn').onclick"
**Forgot PIN?** explains that it can't be recovered and offers to erase everything. **Erase and start over** removes the PIN and the record, then calls [[clearAll]], so it stops at the same error. Reloading the page finishes the job. It also tries to remove a key ending in `-sec`, though the app's progress is kept under `-step`.

@@ resetFoot
**`resetFoot()`** and **`bindForgot()`** put the **Forgot PIN?** link back when the offer is declined.
