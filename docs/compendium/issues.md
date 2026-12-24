Found while restructuring the app and writing this book, in version 8. All of them were already in version 7. **Nothing here has been fixed**: each says where to look, why it matters, and what could be done. The ones marked *seen happening* were reproduced in a browser on the version 7 page.

## [high] [Bug] Clear history doesn't clear anything
[[clearAll]] in [[app/0920-pin-lock.js]] calls `saveSec()`, a function that doesn't exist. After the right PIN, the script stops with an error: the PIN screen stays up, nothing is deleted, and after reloading the history is all still there. **Forgot PIN? › Erase and start over** stops at the same place. There the PIN and history are erased, but the screen is stuck until the page is reloaded, and tonight's progress is left behind, because it looks for a key ending in `-sec` when the app writes `-step`. *Seen happening.*

**Fix:** save the empty progress where `saveSec()` is called now, remove the `-step` key when erasing, and add clearing to the smoke test.

## [high] [Bug] Prayers begun before midnight go back to the start at midnight
A night runs from 4 AM to 4 AM, but [[stepMap]] keeps tonight's progress by the calendar day. With nine prayers said at 11:58 PM, the count is 0 at 12:05 AM, and the next **Amen** goes to the second prayer. What was written is safe; only the place is lost. *Seen happening.*

**Fix:** use `todayK()` in place of `new Date().toDateString()` in [[prayers/0680-progress-tonight.js]].

## [high] [Layout] The page has no margins, no gaps between cards and no background colour
The stylesheet has no rule for `body`, `.wrap` on a phone, or `.col`, and hasn't since version 1. The title and the cards touch the edges of the screen, the cards sit against one another, and the parchment (or deep indigo) background never shows: the page is plain white or black. Titles on the cards are black instead of the app's ink, and anything that relies on the page's own typeface falls back to the browser's. *Seen in every screenshot.*

**Fix:** bring over the `body`, `.wrap`, `.main` and `.col` rules from the top of Rose Garden of Mary's first stylesheet into [[src/css/0010-colours-and-layout.css]].

## [high] [Data safety] Restoring a backup replaces everything without asking
Choosing a file in **Restore a backup** overwrites the history at once ([[app/0900-backup.js]]). An old backup picked by mistake wipes out every night since. There's no undo.

**Fix:** ask first, saying how many nights are in the file and on the phone, as Rose Garden of Mary does since its version 40.

## [medium] [Offline] Each new version deletes the other apps' offline copies
All the Parden Web Apps share one address, so they share one set of caches. When a new version of this app starts, [[sw.js]] deletes every cache except its own: On My Knees, Rose Garden of Mary and the rest lose their offline copies until they're next opened with a connection. This book's is deleted too. Rose Garden of Mary's service worker has the same line, so the others may as well.

**Fix:** delete only caches whose names begin with `intothyhands-`, and check each sibling app.

## [medium] [Data safety] What's typed in the look back dialog can be lost without a word
In the prayers, writing is saved as you type. In the dialog ([[reflection/0420-look-back-dialog.js]]) it's kept only on **Save**. Tapping outside it, pressing Escape, or leaving the app for more than two minutes (it locks, and locking closes pop-ups) loses it.

**Fix:** save as you type there too, or ask before closing when something has changed.

## [medium] [Offline] An error page could be saved as the offline copy
For the page itself, [[sw.js]] saves whatever the network answers, without checking it's a good answer. If GitHub Pages returned an error page once, that would become the offline copy until the next good load.

**Fix:** save it only when `r.ok`, as is already done for the other files.

## [medium] [Wrong label] A night with only a resolution says "Prayed"
In **Recent Nights**, a night that wasn't prayed and has no look back, but has a resolution, is listed as "Prayed" ([[drawPast]]). It has no gold check, but the word is wrong. *Seen happening.*

**Fix:** say "Prayed" only when the night is in `state.days`; otherwise "Made a resolution".

## [medium] [Data safety] A save that fails says nothing
[[save]] ignores the error if the browser refuses to store (full, or a private window), and the sheet still shows "Saved".

**Fix:** have `save()` report whether it worked, show "Saved" only then, and otherwise say once that the phone isn't keeping the history.

## [medium] [Data safety] Nothing reminds you to save a backup
The history is on one phone only, and a browser may clear a site's storage. Rose Garden of Mary has a monthly reminder; this app has none.

**Fix:** copy that reminder.

## [low] [Achievements] Editing an old look back moves an achievement's date
First Thanks, A Grateful Heart, First Look Back and 30 Looks Back are dated by when a look back was last **changed** ([[earnedDates]]). Correcting a word in the first one makes it "earned" today. *Seen happening.*

**Fix:** keep a `createdAt` that never changes, and use it when it's there.

## [low] [Data safety] A damaged backup can stop the app from starting
[[app/0900-backup.js]] checks only that the file has `days`, and saves before it has tried to use the rest. A file with, say, `examen: null` would be reported as "not a backup", but it has already been saved, and [[earnedDates]] fails on it each time the app starts. It would take a hand-edited or damaged file.

**Fix:** check every field before replacing anything.

## [low] [Animation] The moon never rises: it's just there
The stylesheet has a 1.6-second transition for the moon, the darkness and the stars, but [[drawToday]] replaces the whole picture, so there's nothing to animate. The prayer icons' change of colour is lost the same way. The chapter [[drawing-the-screen|Drawing the home screen]] explains it.

**Fix:** when tonight is marked, draw the scene as it was and then change its `transform` and opacities, or use an `animation` that plays on the new picture.

## [low] [Bug] Arrow keys move the prayers behind an achievement card
The key listener in [[prayers/0690-tap-swipe-and-keys.js]] checks for the confirm box but not for the achievement card, which often opens in the middle of the prayers.

**Fix:** do nothing when any pop-up other than the prayers is open.

## [low] [Counting] A kept resolution still counts after the resolution is removed
When a past night's prayers are opened from the calendar and its resolution is removed with **Choose another**, the next night's "I kept it" stays, so **Resolutions kept** goes on counting it, with no button left to take it back. *Seen happening.*

**Fix:** remove the next night's answer along with the resolution.

## [low] [Readability] Gold buttons are hard to read in light mode
**Mark tonight prayed** and **Look back on today** have brown text on gold with a contrast of about 3 to 1; the usual minimum for text this size is 4.5 to 1.

**Fix:** a darker `--gold-ink`, or a paler gold, for buttons in the light theme.

## [low] [Wording] The Closing prays for "my wife, my children"
The page is public, and the closing prayer in [[data/0010-prayers.js]] is written for one family. It may be just as wanted; it's worth knowing before sharing the blank copy.

**Fix:** "my family, and all whom I love" in the shared copies, or leave it.

## [low] [Unused] More than twenty style names belong to sibling apps
Classes for an intentions journal, a history list, a language button and others aren't used by anything here (see [[src/css/0080-lists-and-chips.css]], [[src/css/0160-journal-and-chips.css]], [[src/css/0190-prayer-lines.css]]).

**Fix:** remove them, a file at a time, comparing screenshots.
