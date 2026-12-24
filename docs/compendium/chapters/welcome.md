---
title: Welcome to the compendium
summary: What this book is, how it's organised, and the quickest ways to find your way around.
shots: 390-light-8-history
---
This compendium is a companion to **Into Thy Hands**. It holds every line of the app's code and explains what it does, from the Sign of the Cross that opens the night prayers to the medal for a year of nights in a row.

It's built from the app's own source files, so the code you read here is the code of the version shown on the home page. When a file changes, any explanation written for the old version is flagged **needs review** until it has been re-read.

## How the book is organised

The book follows the app, not the folders on disk, though the two mostly line up:

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out, how it's built, and a short primer on the JavaScript it uses. |
| 🧱 **Foundations** | The saved data, why a night runs from 4 AM to 4 AM, streaks, and how the home screen is drawn. |
| 🌙 **The night prayer** | The sixteen prayers, their words, the box that shows one at a time, swiping, the controller, and finishing. |
| 🕯️ **The reflection on the day** | Giving thanks, where I saw God, where I fell short, and one resolution for tomorrow. |
| 🌌 **The home screen** | The night scene and tonight's card, the numbers, the calendar and recent nights. |
| 🏅 **The achievements** | The 25 medals, how their dates are found, and how they're drawn. |
| 🔒 **Around the app** | Pop-ups, the theme, the PIN lock, backups, installing and working offline. |
| 🎨 **The look** | The colours in light and dark, and every stylesheet. |

Each part opens with **concept chapters** that explain how that area works overall, followed by its **folders**. Each folder lists its files in the order they run, and every file has its own page.

## Reading a file

A file's page shows the code on the left (or on top, on a phone) and the explanation beside it. Each explanation block covers the lines from where it starts to where the next one begins; tap a block to jump to its lines. Names in the code are links: tap `nightSvg` anywhere to see where it's defined and who uses it.

Screenshots taken by the smoke test sit beside the code that draws them. The history in them is made up for the test: generic gifts, generic look backs, nobody's real nights.

## Live examples

Some chapters have **live examples**: a piece of the app's real code in an editor, with what it does shown underneath. Change a number, a colour or a rule, and the result updates as you type.

- **The top part** is the app's own code, copied from its file on every build. **Below `Try it`** is a little code that uses it and shows the result. You can change either part.
- **Your edits are kept** on this device until you press **Reset**.
- **Mistakes are safe.** Each run happens in a sealed-off worker that can't touch the app, this page or your saved nights, and is stopped after a few seconds.
- **Things to try** under each example suggests edits worth making.

Here is one to start with: the scene on tonight's card. The buttons choose whether tonight has been prayed.

```try
id: first-edit
title: Your first edit: the moon over the cross
kind: art
show: nightSvg
inputs: Not yet prayed = 0 | Prayed = 1
ideas: Leave the moon half risen: change `risen ? 0 : 78` to `risen ? 0 : 30` | Make the stars bigger: change `i % 4 ? 1 : 1.5` to `i % 4 ? 2 : 3` | Turn the crescent into a full moon: move the mask's black circle away by changing `cx="242"` to `cx="342"`
---
svg(nightSvg(!!input), { width: 420, caption: input ? 'The moon has risen' : 'Dusk, before you pray' });
```

## Finding things

- **Search** (⌕ at the top) finds files, functions, chapters and any word in the explanations or the code.
- **The index** in the appendices lists every function and value the app defines, A to Z.
- **What's explained so far** shows how much of each file has an explanation, and which ones need review.
- [Optimizations & corrections](#/issues) lists problems and ideas found while writing this book. They are listed, not fixed.
