---
title: The PIN, backups, installing and working offline
summary: What the PIN does and doesn't protect, how backups work, and how the app keeps going with no connection.
shots: 390-light-0-pin
---
## The PIN

!shot 390-light-0-pin | Creating a PIN on a first visit

[[app/0920-pin-lock.js]] keeps the page private from someone picking up your phone:

- On a first visit you **create** a 4-digit PIN and enter it again. (The blank copy waits until you choose to set one; that's `REQUIRE_PIN`.)
- The digits aren't stored. What's stored is a random **salt** and a **hash** of the salt and PIN together ([[hashPin]]).
- The app **locks again** after more than two minutes in the background, and the padlock in the header locks it at once.
- A **forgotten PIN** can't be recovered, only erased along with the history.

### What it protects, honestly

It's a **privacy screen**, not encryption. The data is plain text in the browser's storage, and there are only 10,000 PINs:

```try
id: pin-hash
title: How long does a 4-digit PIN last?
kind: logic
show: h53, hashPin
ideas: Try six digits: change `10000` to `1000000` and `padStart(4` to `padStart(6` | Hash the same PIN with two different salts and compare
---
const salt = 'k3j9xq2a', saved = hashPin('2718', salt);
print('Stored: salt ' + salt + ', hash ' + saved);
const t0 = Date.now();
let found = null;
for (let i = 0; i < 10000 && !found; i++) {
  const pin = String(i).padStart(4, '0');
  if (hashPin(pin, salt) === saved) found = pin;
}
print(`Found by trying them all, in ${Date.now() - t0} ms: ${found}`);
```

That's a fair trade: it keeps a passer-by out without any risk of losing your nights to a lost key. The phone's own lock is the real protection.

## Backups

Your history lives only on this phone. **Save a backup** downloads it as a small file, and **Restore a backup** puts it back ([[app/0900-backup.js]]). Restoring **replaces** what's there, and in this version it doesn't ask first. The app also asks the browser not to clear its storage ([[app/0950-service-worker.js]]), but that's a request, not a promise.

## Installing

[[app/0910-install.js]] shows an **Install** button. On Android it opens the browser's own prompt; on an iPhone, which has none, it shows the steps. Already installed, or opened as a file, it stays hidden.

## Working offline

[[sw.js]], the **service worker**, saves the app's files the first time it's opened.

- **The page**: the network first, so a new version shows as soon as there is one, then the saved copy if there's no connection.
- **Icons and fonts**: the saved copy at once, refreshed in the background.
- **This book** is left alone: it has a service worker of its own.

All the Parden Web Apps live at one address, `woodenbehere.github.io`, and share one set of caches. When a new version of this app starts, it deletes every cache but its own, which includes the other apps'. See the [list of problems](#/issues).
