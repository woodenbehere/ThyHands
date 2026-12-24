---
title: What the prayer box says
summary: The small heading and the body for each of the sixteen prayers.
shots: 390-light-3-thanks 390-light-4-look-back 390-light-5-tomorrow
---
@@ ^
**`stepBody(i)`** returns `sub` (the line under the title) and `body`. Most prayers are just their words through [[lines]]. The first ones here: the Sign of the Cross, the Evening Prayer, and tonight's passage with its reference and Bible.

@@ stepBody / if (id === 'thanks')
**Give Thanks.** The boxes come from [[exFields]], which draws thanks *and* the two questions; this keeps the part before "Where did I see God". It finds the place by the exact text of that label, so changing the label in one file without the other would break both prayers.

@@ stepBody / if (id === 'review')
**Look Back on the Day** keeps the other part, and puts above it the morning's resolution from On My Knees and last night's with its **I kept it** buttons.

@@ stepBody / if (id === 'resol')
**Tomorrow I Will…**: the choice already made, with **Choose another**, or the suggestions. The rest are words again.
