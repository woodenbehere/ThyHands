---
title: The build and the tools
summary: How index.html is made from src/, how the version is kept in one place, and the checks run before every release.
---
Everything here runs with Node.js, from the project folder. In VS Code, **Ctrl+Shift+B** runs the build, and **Terminal › Run Task** lists the rest.

## Building

[[tools/build.mjs]] reads the template, puts the joined stylesheets where it says `/*@@CSS@@*/` and the joined script where it says `/*@@JS@@*/`, and writes `index.html`.

The published page is **minified**: spaces, line breaks and comments are removed, but **names are kept**, so the browser's console can still reach `state` or `streaks()`. `node tools/build.mjs --dev` writes it unminified, which is easier to read in a debugger.

`node tools/build.mjs --copies` also writes two **standalone copies** to `dist/`: one file that opens straight from the phone's files, with the icons inside it, and a **blank** one that doesn't ask for a PIN until you choose one.

## One version number

The version lives in one place: `VERSION` in [[sw.js]]. Changing it is what makes phones refresh their saved copy. The build copies the number into the footer and `APP_VERSION`. [[tools/version.mjs]] bumps it and rebuilds in one step.

## Checks

| Command | What it checks |
|---|---|
| `node tools/build.mjs --check` | That `index.html` matches `src/`. |
| `npx eslint src/js` | Names used but never defined, duplicate keys, and the like. |
| `node tools/smoke.mjs` | Opens the app in a real (headless) Chrome at 344, 390 and 884 pixels wide, in light and dark, and prays a whole night: by button, swipe, arrow key and a pretend controller. The screenshots in this book come from it. |
| `node tools/compendium.mjs --check` | That this book is up to date, and no explanation is out of date with its code. |
| `node tools/try-check.js` | That every live example runs. |

GitHub runs the same checks on every push ([[.github/workflows/check.yml]]), so a mistake shows up as a red ✗ on the commit.

The linter earned its place on its first day: it found a call to a function that doesn't exist, in the code behind **Clear history**. It's on the [list of problems](#/issues).
