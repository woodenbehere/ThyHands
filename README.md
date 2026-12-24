# Into Thy Hands

Night prayer and a look back on the day, for the phone: sixteen prayers in four sections, said one at a time; a passage of Scripture each night in the Douay-Rheims or the World English Bible; an examen (thanks, where I saw God, where I fell short, tomorrow I will…); streaks, a calendar and 25 achievements. Everything stays on the phone. It works offline, installs to the home screen, and is locked with a PIN. It's the evening companion to On My Knees.

Use it: https://woodenbehere.github.io/ThyHands/

Jacoby / Parden Web Apps 2026

**Code Compendium:** https://woodenbehere.github.io/ThyHands/compendium/ explains every line of the code, with live examples you can edit and run, and lists problems found. It installs as its own app (the moon and cross with a CC seal).

## Working on the code

The app is one page, `index.html`, but that file is **built** from the sources in `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head and all the markup
  css/NNNN-name.css        the styles, one file per part of the page
  js/data/                 the words: prayers, suggested resolutions, Scripture passages
  js/core/                 setup, saved data, dates, tonight's passage, streaks, render()
  js/reflection/           the look back on the day, and Tomorrow I will…
  js/home/                 the home screen: night scene, tonight's card, stats, calendar, recent nights
  js/achievements/         the list, the dates they were earned, the medals
  js/prayers/              the prayers sheet: icons, prayer box, swipe, keys, controller, finishing
  js/ui/                   confirm box, pop-ups, toast, starlight, theme
  js/app/                  backup, install, PIN lock, start-up, offline
  types/app.d.ts           the shape of the saved data, for autocomplete
tools/                     build, code map, version bump, smoke test
CODEMAP.md                 every file and every function, with links (generated)
compendium/                the Code Compendium app (built; its data is generated)
docs/compendium/           the compendium's chapters and explanations (written by hand)
```

The script files all run in one shared scope, in the order of their numbers, exactly as if they were one script. So a function in `home/` can call one in `prayers/` with no imports. Numbers go up in tens, so a new file can slot in between two others.

**[CODEMAP.md](CODEMAP.md)** lists every file and every top-level name with a link to its line. In VS Code, Ctrl+P and a file name, or Ctrl+Shift+O and a function name, gets you anywhere fast.

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). Then:

- **Ctrl+Shift+B** builds `index.html`.
- **Terminal › Run Task** has the rest: unminified build for debugging, standalone copies, lint, code map, and a local server.
- Saving a `.js` or `.css` file formats it with Prettier.
- `index.html` and `CODEMAP.md` open read-only, as a reminder that they're generated.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug in the browser |
| `node tools/build.mjs --copies` | Also write `dist/ThyHands.html` and `-blank.html` (standalone, open from phone files) |
| `node tools/version.mjs` | Bump the version (in `sw.js`; the footer follows) and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like |
| `node tools/smoke.mjs` | Open the app at 344, 390 and 884 px in light and dark and walk through a whole night |

### Releasing a change

1. Edit `src/`.
2. `node tools/version.mjs` (bumps `sw.js` and rebuilds).
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/smoke.mjs`.
4. Update the compendium: `node tools/compendium.mjs --status` lists explanations to review; see CLAUDE.md.
5. Add a section to `CHANGELOG.md`, commit and push. GitHub runs the same checks on every push.

### Where to change things

- **Prayer wording:** `src/js/data/0010-prayers.js`.
- **Suggested resolutions:** `src/js/data/0020-resolutions.js`.
- **Scripture passages:** `src/js/data/0030-scripture.js`.
- **The order of the prayers and the sections:** `src/js/prayers/0620-steps-and-sections.js`.
- **Achievements:** `src/js/achievements/0500-the-list.js` (the list) and `0510-earned-dates.js` (the rules).
- **Colours** (light and dark): the top of `src/css/0010-colours-and-layout.css`.
