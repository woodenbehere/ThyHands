---
title: The saved data
summary: Everything the app remembers, where it's kept, and how it's loaded, saved, backed up and cleared.
---
Everything is kept in the browser's `localStorage`, on this phone only.

## The main record

Under the key `intothyhands-data` is one object, `state` (see [[blankState]] for its empty form). Almost everything in it is filed **by night**:

| Field | What it holds |
|---|---|
| `days` | The nights prayed: `{ at, src, bible, set }`. `at` is when it was counted; `src` is `app` when finished in the prayers sheet, `mark` when marked by hand; `bible` is the Bible in use when it was finished in the app; `set` is true when a past night was filled in later. |
| `examen` | The look backs: `{ thanks: [three], saw, fell, updatedAt }`. |
| `resolutions` | "Tomorrow I will…", under the night it was **made**: `{ text, at }`. |
| `kept` | Whether the night before's resolution was kept, under the night it was **answered**: `{ v: 'yes' or 'no', at }`. |
| `badges` | Each achievement earned, with its date. |
| `updatedAt` | When anything last changed. |

A look back and a prayed night are separate. You can look back without praying, or pray without writing.

## Smaller keys

| Key | Holds |
|---|---|
| `intothyhands-data-step` | How many of the sixteen prayers are said, per night ([[stepState]]). |
| `intothyhands-data-bible` | `dr` or `web`. |
| `intothyhands-data-fs` | The prayer text size, 0 to 5. |
| `intothyhands-theme` | `auto`, `light` or `dark`. |
| `intothyhands-pin` | The PIN, as a salt and a hash, never the digits. |

One key belongs to another app: `onmyknees-data`. If **On My Knees** is used on the same site, this app **reads** it, and never writes to it ([[omk]]).

## Loading and saving

When the page loads, [[core/0100-setup-and-saved-data.js]] reads the main record. If it parses and has `days`, it's laid over a blank state, so a field a newer version adds is there, empty, in an older record. Anything that fails to load leaves the blank state in place.

[[save]] writes the whole record after every change.

## Worked out, not stored

Streaks, totals, the calendar and the achievements are **worked out from the history every time**. Unmark a night and every number corrects itself. `badges` is stored only so the app can tell which achievements are *new* ([[evalBadges]]).

## Backup, restore, clear

**Save a backup** downloads `state` as `into-thy-hands-backup-YYYY-MM-DD.json`. **Restore a backup** replaces everything with such a file ([[app/0900-backup.js]]). Settings and the PIN aren't in it.

**Clear history** is meant to empty the record after asking for the PIN. In version 8 it doesn't finish; see the [list of problems](#/issues).
