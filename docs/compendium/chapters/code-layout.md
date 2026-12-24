---
title: How the code is laid out
summary: One page built from eighty small files that run as a single script and a single stylesheet, and why it's done that way.
---
The app is one web page, `index.html`, with everything inside it: the markup, the styles and the script. That is what GitHub Pages serves and what your phone saves for offline use. But nobody edits `index.html` directly. It is **built** from the files in `src/`.

## The source folders

| Folder | What's in it |
|---|---|
| `src/index.template.html` | The page: the head, and the markup for the cards, the PIN screen, the prayers sheet and the pop-ups. |
| `src/css/` | The styles, one file per part of the page, joined in number order. |
| `src/js/data/` | The words: the prayers, the suggested resolutions, the Scripture passages. |
| `src/js/core/` | Setup, the saved data, dates, tonight's passage, streaks, and `render()`. |
| `src/js/reflection/` | The look back on the day, and Tomorrow I will…. |
| `src/js/home/` | The home screen's cards. |
| `src/js/achievements/` | The list, the rules, and the medals. |
| `src/js/prayers/` | The prayers sheet: icons, the prayer box, moving through it, finishing. |
| `src/js/ui/` | The confirm box, pop-ups, short messages, falling starlight, the theme. |
| `src/js/app/` | Backup, the install button, the PIN lock, start-up and offline support. |

## One script in many files

Every script file is named `NNNN-name.js`. The build joins them **in order of that number, across all folders**, into one script. So `data/0010-prayers.js` runs first and `app/0950-service-worker.js` last. That's why the numbers in one folder can have gaps: `reflection/0420` runs after `ui/0410`.

Because they become one script, they share **one scope**: a function defined in `core/` can be called from `prayers/` with no `import`.

Order still matters for code that **runs at once** when the page loads, rather than inside a function. [[app/0940-start-up.js]] draws the screen and shows the PIN screen, so it's near the end, when everything it calls exists. Functions are different: one function can call another defined in a later file, because by the time anyone taps a button every file has run.

Numbers go up in tens, so a new file can slot in between two others without renumbering anything.

## Where it came from

Up to version 7 the app was a single `index.html` of 1,443 lines. Version 8 cut it into these files without changing the program: the old and new scripts, with spacing and comments removed, are the same text apart from the version number.

## Generated files

- `index.html` is built from `src/` (see [[build-and-tools|The build and the tools]]).
- `CODEMAP.md` lists every file and every function with links to their lines.
- `tools/globals.json` lists every top-level name, so the linter knows they're defined.
- `compendium/data/` is this book's contents.
