---
title: The look back dialog
summary: The writing boxes used everywhere, and the dialog that opens for today or a past night.
shots: 390-dark-10-look-back-dialog
---
@@ ^
**`exFields(k, pre)`**: the three lines for thanks and the two boxes. `pre` goes in front of each id (`s` in the prayers sheet, `d` in the dialog), so both can be on the page at once. The `data-ex` and `data-ek` attributes say which answer and which night; the sheet's typing listener uses them.

@@ exCtx
**`exCtx`**: which night the dialog is for, and where to return to. **`exDelArmed`**: whether Delete has been tapped once.

@@ openEx
**`openEx(c)`** fills the dialog and shows it. The line under the title gives this morning's resolution and when the look back was last saved. **Delete** appears only if there's something to delete.

@@ exBack
**`exBack()`** returns to the calendar's day if that's where you came from.

@@ "$('exCancel').onclick"
**Cancel** closes without saving.

@@ "$('exSave').onclick"
**Save** writes all five answers, then says what happened: saved, removed (everything was emptied), or nothing written.

@@ "$('exDelete').onclick"
**Delete** needs two taps: the first changes the button to "Tap again to delete this look back".
