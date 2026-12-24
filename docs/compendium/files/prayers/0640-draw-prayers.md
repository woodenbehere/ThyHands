---
title: Drawing the prayers sheet
summary: The four sections once, then the icons and the box after every step.
shots: 390-light-2-praying 390-light-6-all-said
---
@@ ^
**`drawPrayers()`** builds the sheet: which night it is, the four folding sections with the current one open, and the finish box. Then [[drawSteps]] fills in the icons and the prayer.

@@ secEl
**`secEl(j)`** finds a section on the page.

@@ drawSteps
**`drawSteps(pop)`** brings everything into line with the number of prayers said. First the icons in every section: gold if all are said, filled if before your place, outlined if at it. `pop` is the one just said. Boxes in the other sections are emptied, so the page never has two writing boxes with the same id.

@@ drawSteps / const box = secEl(cs)
**The box** in the current section. When all are said, it says so and offers only Back.

@@ drawSteps / const st = PR_STEPS[c]
**Otherwise it shows the prayer**: title, place in the section ("3 of 5"), a hint about swiping, the words, and the two buttons. The last prayer's button reads **Amen ✓**. **Choose another**, inside the resolution, is wired here because the box has just been made.
