---
title: The confirm box
summary: One "Are you sure?" for the whole app.
---
@@ ^
**`confirmBox(title, text, yes, cb, cancelCb)`** asks, and remembers what to do for each answer. `cancelCb` is optional; the calendar uses it to come back to the day.

@@ "$('confirmNo').onclick"
**Each button** closes the box, forgets both actions, and then runs the one chosen. They're forgotten first so that an action can open another question. Closing it by tapping outside or with Escape does neither.
