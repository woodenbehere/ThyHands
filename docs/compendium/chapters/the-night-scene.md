---
title: The night scene
summary: The cross on the hill, the moon that waits below it, and how the picture is built from a few shapes.
shots: 390-light-1a-tonight 390-dark-1a-tonight
---
Tonight's card shows the same picture as the app's icon: a cross on a hill at dusk. Before you pray, the moon is low behind the hill. Once the night is counted it's high in the sky, the sky is darker, and the stars are out.

It's drawn by one function, [[nightSvg]], from one question: *has tonight been prayed?* From back to front:

1. **The sky**: a gradient of three colours, `--sky1` to `--sky3`. They're set by the theme, so the dusk is deeper in dark mode.
2. **The dark**: a night-blue sheet over it, clear before and 45% after.
3. **The stars**: sixteen small circles. Before, one in three is faintly visible; after, all of them.
4. **The moon**: a disc with a bite taken out by a *mask*, and a soft glow behind. Before, it's moved 78 units down, where the hills cover most of it.
5. **Two hills**, one behind the other, and **the cross**: two rectangles in the colour of the nearer hill.

Because the hills are drawn **after** the moon, they hide it. Nothing calculates what's hidden: the order of drawing does it.

You can change it in the [[welcome|first live example]]. When the stars are out, two of every three twinkle gently, unless the phone is set to reduce motion.
