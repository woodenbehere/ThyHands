---
title: The sixteen prayers and four sections
summary: The order of the prayers, and where each section begins and ends.
---
@@ ^
**`PR_STEPS`**: the prayers in order, each with an id, an icon and a title. **`PR_N`** is how many there are, so the rest of the code never says "16".

@@ PR_SECS
**`PR_SECS`**: the four sections. `from` is the first prayer's position and `to` is one past the last, so each section begins where the one before ends.

@@ secOf
**`secOf(i)`**: which section a prayer is in.
